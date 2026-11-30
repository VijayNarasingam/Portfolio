import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "vn_admin_session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  const isAdmin = pathname.startsWith("/admin");

  const sessionCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  // Protect admin routes (except login) — redirect to login if no session cookie
  if (isAdmin && !isLogin && !sessionCookie) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // If already has session cookie and trying to access login, redirect to dashboard
  if (isLogin && sessionCookie) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
