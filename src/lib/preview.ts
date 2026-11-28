import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const PREVIEW_COOKIE = "vn_preview";
const ISSUER = "vijay-portfolio";
const AUDIENCE = "admin-preview";

function secretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET is required to create preview tokens.");
  }
  return new TextEncoder().encode(secret);
}

function secureCookies() {
  return process.env.NODE_ENV === "production" || process.env.COOKIE_SECURE === "true";
}

export async function createPreviewToken(adminId: string) {
  return new SignJWT({ purpose: "preview" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(adminId)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime("30m")
    .sign(secretKey());
}

export async function verifyPreviewToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      issuer: ISSUER,
      audience: AUDIENCE,
    });
    return payload.sub ?? null;
  } catch {
    return null;
  }
}

export async function getPreviewMode() {
  const store = await cookies();
  const token = store.get(PREVIEW_COOKIE)?.value;
  if (!token) return false;
  return Boolean(await verifyPreviewToken(token));
}

export async function setPreviewCookie(adminId: string) {
  const token = await createPreviewToken(adminId);
  const store = await cookies();
  store.set(PREVIEW_COOKIE, token, {
    httpOnly: true,
    secure: secureCookies(),
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 60,
  });
}

export async function clearPreviewCookie() {
  const store = await cookies();
  store.delete(PREVIEW_COOKIE);
}
