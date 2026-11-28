import { NextResponse } from "next/server";

const SESSION_COOKIE = "vn_admin_session";

export async function middleware(request: Request) {
  const { pathname } = new URL(request.url);
  const isLogin = pathname === "/admin/login";
  const isAdmin = pathname.startsWith("/admin");

  const sessionCookie = request.headers.get("cookie")?.includes(
    `${SESSION_COOKIE}=`,
  );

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
