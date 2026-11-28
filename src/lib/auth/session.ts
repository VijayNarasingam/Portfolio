import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminSessions, adminUsers } from "@/lib/db/schema";
import { ApiError } from "@/lib/api";
import { getIpHash, getUserAgent } from "./request";

export const SESSION_COOKIE = "vn_admin_session";
export const CSRF_COOKIE = "vn_admin_csrf";
export const SESSION_DAYS = 7;

export type AdminSessionContext = {
  admin: {
    id: string;
    username: string;
    displayName: string;
    lastLoginAt: Date | null;
  };
  session: {
    id: string;
    csrfToken: string;
    expiresAt: Date;
    lastUsedAt: Date;
  };
};

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function secureCookies() {
  return process.env.NODE_ENV === "production" || process.env.COOKIE_SECURE === "true";
}

function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: secureCookies(),
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

function csrfCookieOptions(maxAge: number) {
  return {
    httpOnly: false,
    secure: secureCookies(),
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function createSession(adminId: string, request: Request) {
  const token = randomBytes(32).toString("base64url");
  const csrfToken = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await db.insert(adminSessions).values({
    tokenHash: hashToken(token),
    csrfToken,
    adminId,
    expiresAt,
    ipHash: getIpHash(request),
    userAgent: getUserAgent(request),
  });

  await db
    .update(adminUsers)
    .set({ lastLoginAt: new Date(), updatedAt: new Date() })
    .where(eq(adminUsers.id, adminId));

  const store = await cookies();
  store.set(SESSION_COOKIE, token, sessionCookieOptions(SESSION_DAYS * 24 * 60 * 60));
  store.set(CSRF_COOKIE, csrfToken, csrfCookieOptions(SESSION_DAYS * 24 * 60 * 60));

  return { token, csrfToken, expiresAt };
}

export async function getSessionFromToken(
  token: string | undefined | null,
): Promise<AdminSessionContext | null> {
  if (!token) return null;

  const [row] = await db
    .select({
      sessionId: adminSessions.id,
      csrfToken: adminSessions.csrfToken,
      expiresAt: adminSessions.expiresAt,
      lastUsedAt: adminSessions.lastUsedAt,
      adminId: adminUsers.id,
      username: adminUsers.username,
      displayName: adminUsers.displayName,
      lastLoginAt: adminUsers.lastLoginAt,
    })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.adminId, adminUsers.id))
    .where(eq(adminSessions.tokenHash, hashToken(token)))
    .limit(1);

  if (!row) return null;

  if (row.expiresAt.getTime() <= Date.now()) {
    await db.delete(adminSessions).where(eq(adminSessions.id, row.sessionId));
    return null;
  }

  const context: AdminSessionContext = {
    admin: {
      id: row.adminId,
      username: row.username,
      displayName: row.displayName,
      lastLoginAt: row.lastLoginAt,
    },
    session: {
      id: row.sessionId,
      csrfToken: row.csrfToken,
      expiresAt: row.expiresAt,
      lastUsedAt: row.lastUsedAt,
    },
  };

  if (Date.now() - row.lastUsedAt.getTime() > 5 * 60 * 1000) {
    await db
      .update(adminSessions)
      .set({ lastUsedAt: new Date() })
      .where(eq(adminSessions.id, row.sessionId));
  }

  return context;
}

export async function getSession(): Promise<AdminSessionContext | null> {
  const store = await cookies();
  return getSessionFromToken(store.get(SESSION_COOKIE)?.value);
}

export async function requireAdminPage() {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function requireAdminApi(
  request: NextRequest,
  options: { csrf?: boolean } = {},
): Promise<AdminSessionContext> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await getSessionFromToken(token);

  if (!session) {
    throw new ApiError(401, "UNAUTHORIZED", "Your session has expired. Please sign in again.");
  }

  if (options.csrf !== false) {
    const headerToken = request.headers.get("x-csrf-token");
    if (!headerToken || !safeEqual(headerToken, session.session.csrfToken)) {
      throw new ApiError(403, "INVALID_CSRF", "Security check failed. Refresh the page and try again.");
    }

    const origin = request.headers.get("origin");
    if (origin) {
      try {
        const originUrl = new URL(origin);
        const requestHost = request.headers.get("host");
        if (requestHost && originUrl.host !== requestHost) {
          throw new ApiError(403, "INVALID_ORIGIN", "Request origin is not allowed.");
        }
      } catch (error) {
        if (error instanceof ApiError) throw error;
        throw new ApiError(403, "INVALID_ORIGIN", "Request origin is not allowed.");
      }
    }
  }

  return session;
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;

  if (token) {
    await db.delete(adminSessions).where(eq(adminSessions.tokenHash, hashToken(token)));
  }

  store.delete(SESSION_COOKIE);
  store.delete(CSRF_COOKIE);
}

export async function clearAllSessionsForAdmin(adminId: string) {
  await db.delete(adminSessions).where(eq(adminSessions.adminId, adminId));
}

export async function clearSessionCookies() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(CSRF_COOKIE);
}
