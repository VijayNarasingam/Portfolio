import { NextRequest } from "next/server";
import { eq, lt } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminSessions, adminUsers } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { loginSchema } from "@/lib/validation/schemas";
import { verifyDummyPassword, verifyPassword } from "@/lib/auth/password";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import {
  assertSameOrigin,
  getIpHash,
  hashIdentifier,
} from "@/lib/auth/request";
import { createSession } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    try {
      assertSameOrigin(request);
    } catch {
      throw new ApiError(403, "INVALID_ORIGIN", "Request origin is not allowed.");
    }

    const ipHash = getIpHash(request);
    const ipLimit = await checkRateLimit(`login:ip:${ipHash}`, 15, 15 * 60);
    if (!ipLimit.allowed) {
      throw new ApiError(
        429,
        "RATE_LIMITED",
        "Too many sign-in attempts. Please wait 15 minutes and try again.",
      );
    }

    const payload = await parseBody(request, loginSchema);
    const username = payload.username.toLowerCase();

    const userLimit = await checkRateLimit(
      `login:user:${hashIdentifier(`${username}:${ipHash}`)}`,
      6,
      15 * 60,
    );
    if (!userLimit.allowed) {
      throw new ApiError(
        429,
        "RATE_LIMITED",
        "Too many sign-in attempts for this account. Please wait 15 minutes.",
      );
    }

    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.username, username))
      .limit(1);

    if (!admin) {
      await verifyDummyPassword(payload.password);
      await logAudit({
        adminId: null,
        action: "login_failed",
        entity: "auth",
        metadata: { username },
        request,
      });
      throw new ApiError(401, "INVALID_CREDENTIALS", "Invalid username or password.");
    }

    const valid = await verifyPassword(payload.password, admin.passwordHash);
    if (!valid) {
      await logAudit({
        adminId: admin.id,
        action: "login_failed",
        entity: "auth",
        entityId: admin.id,
        metadata: { username },
        request,
      });
      throw new ApiError(401, "INVALID_CREDENTIALS", "Invalid username or password.");
    }

    await db.delete(adminSessions).where(lt(adminSessions.expiresAt, new Date()));
    const session = await createSession(admin.id, request);

    await logAudit({
      adminId: admin.id,
      action: "login",
      entity: "auth",
      entityId: admin.id,
      request,
    });

    return noStoreJson({
      ok: true,
      admin: {
        username: admin.username,
        displayName: admin.displayName,
      },
      csrfToken: session.csrfToken,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
