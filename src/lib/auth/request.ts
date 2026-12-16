import { createHmac } from "node:crypto";
import { isIP } from "node:net";

function normalizeIpCandidate(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let value = raw.trim().replace(/^"+|"+$/g, "");
  if (!value || value.length > 64) return null;

  // Handle bracketed IPv6 with optional port, e.g. "[::1]:3000"
  if (value.startsWith("[")) {
    const closeIdx = value.indexOf("]");
    if (closeIdx === -1) return null;
    value = value.slice(1, closeIdx);
  } else if (value.includes(".") && value.includes(":")) {
    const lastColon = value.lastIndexOf(":");
    const lower = value.toLowerCase();
    if (lower.startsWith("::ffff:")) {
      // Strip IPv4-mapped IPv6 prefix so IPv4 and ::ffff:IPv4 share the same bucket.
      value = value.slice(7);
      const portColon = value.lastIndexOf(":");
      if (portColon !== -1 && /^\d+$/.test(value.slice(portColon + 1))) {
        value = value.slice(0, portColon);
      }
    } else if (/^\d+$/.test(value.slice(lastColon + 1)) && value.indexOf(":") === lastColon) {
      value = value.slice(0, lastColon);
    }
  }

  const family = isIP(value);
  if (family === 0) return null;
  return family === 6 ? value.toLowerCase() : value;
}

export function getClientIp(request: Request) {
  // Prefer single-IP headers set by trusted edge/reverse proxies before x-forwarded-for.
  const directCandidates = [
    request.headers.get("x-vercel-forwarded-for"),
    request.headers.get("cf-connecting-ip"),
    request.headers.get("x-real-ip"),
  ];

  for (const header of directCandidates) {
    if (!header) continue;
    const first = header.split(",")[0];
    const normalized = normalizeIpCandidate(first);
    if (normalized) return normalized;
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    for (const part of forwarded.split(",")) {
      const normalized = normalizeIpCandidate(part);
      if (normalized) return normalized;
    }
  }

  return "unknown";
}

export function hashIdentifier(value: string) {
  const secret = process.env.SESSION_SECRET || getSessionSecret();
  return createHmac("sha256", secret).update(value).digest("hex");
}

function getSessionSecret(): string {
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET is required in production.");
  }
  return "local-development-only-secret";
}

export function getIpHash(request: Request) {
  return hashIdentifier(getClientIp(request));
}

export function getUserAgent(request: Request) {
  return (request.headers.get("user-agent") || "").slice(0, 500);
}

/**
 * Rejects cross-origin state-changing requests. Checks Sec-Fetch-Site, Origin,
 * and Referer (when Origin is omitted) against the request's Host header.
 */
export function assertSameOrigin(request: Request) {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite.toLowerCase() === "cross-site") {
    throw new Error("Request origin is not allowed.");
  }

  const requestHost = (
    request.headers.get("host") ||
    (() => {
      try {
        return new URL(request.url).host;
      } catch {
        return "";
      }
    })()
  ).toLowerCase();

  const origin = request.headers.get("origin");
  if (origin) {
    let originHost: string;
    try {
      originHost = new URL(origin).host.toLowerCase();
    } catch {
      throw new Error("Invalid request origin.");
    }

    if (requestHost && originHost !== requestHost) {
      throw new Error("Request origin is not allowed.");
    }
    return;
  }

  const referer = request.headers.get("referer");
  if (referer) {
    let refererHost: string;
    try {
      refererHost = new URL(referer).host.toLowerCase();
    } catch {
      throw new Error("Invalid request referer.");
    }

    if (requestHost && refererHost !== requestHost) {
      throw new Error("Request origin is not allowed.");
    }
  }
}
