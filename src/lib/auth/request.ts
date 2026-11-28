import { createHmac } from "node:crypto";

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || request.headers.get("cf-connecting-ip") || "unknown";
}

export function hashIdentifier(value: string) {
  const secret = process.env.SESSION_SECRET || "local-development-only-secret";
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function getIpHash(request: Request) {
  return hashIdentifier(getClientIp(request));
}

export function getUserAgent(request: Request) {
  return (request.headers.get("user-agent") || "").slice(0, 500);
}

/**
 * Rejects cross-origin state-changing requests. Browsers always send Origin on
 * fetch POSTs, so a mismatch means the request did not come from this site.
 */
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new Error("Invalid request origin.");
  }

  const host = request.headers.get("host");
  if (host && originHost !== host) {
    throw new Error("Request origin is not allowed.");
  }
}
