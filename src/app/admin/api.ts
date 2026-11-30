"use client";

const API = "/api/admin";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

/** Fetch an admin API endpoint with cookies, parsing JSON and surfacing errors. */
export async function json<T>(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<T> {
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  const headers = new Headers(init.headers);
  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(input, {
    ...init,
    credentials: "include",
    headers,
  });

  let body: unknown;
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? (body as { error?: string }).error
        : `Request failed (${res.status})`;
    throw new Error(String(message));
  }

  return body as T;
}

/** Fetch the CSRF token (reading the non-httpOnly cookie first, or falling back to /session). */
export async function getCsrfToken(): Promise<string> {
  const cookieToken = readCookie("vn_admin_csrf");
  if (cookieToken) return cookieToken;

  const data = await json<{ authenticated: boolean; csrfToken: string }>(
    `${API}/session`,
  );
  if (!data.authenticated || !data.csrfToken) {
    throw new Error("Not authenticated. Please sign in again.");
  }
  return data.csrfToken;
}

/** Send a CSRF-protected mutation to the admin API. */
export async function adminFetch<T = unknown>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const token = await getCsrfToken();
  const headers = new Headers(init.headers);
  headers.set("x-csrf-token", token);
  const url = path.startsWith("/api/") ? path : `${API}${path}`;
  return json<T>(url, {
    ...init,
    headers,
  });
}
