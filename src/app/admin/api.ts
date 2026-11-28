"use client";

const API = "/api/admin";

/** Fetch an admin API endpoint with cookies, parsing JSON and surfacing errors. */
export async function json<T>(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<T> {
  const res = await fetch(input, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init.headers },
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

/** Fetch the CSRF token (requires a valid admin session). */
export async function getCsrfToken(): Promise<string> {
  const data = await json<{ authenticated: boolean; csrfToken: string }>(
    `${API}/session`,
  );
  if (!data.authenticated || !data.csrfToken) {
    throw new Error("Not authenticated. Please sign in again.");
  }
  return data.csrfToken;
}

/** Send a CSRF-protected mutation to the admin API. */
export async function adminFetch(
  path: string,
  init: RequestInit = {},
): Promise<unknown> {
  const token = await getCsrfToken();
  return json(`${API}${path}`, {
    ...init,
    headers: { "x-csrf-token": token, ...init.headers },
  });
}
