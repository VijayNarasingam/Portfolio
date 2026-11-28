import { NextRequest, NextResponse } from "next/server";
import { clearPreviewCookie } from "@/lib/preview";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function safePath(value: string | null) {
  if (!value) return "/admin";
  if (!value.startsWith("/") || value.startsWith("//")) return "/admin";
  return value;
}

export async function GET(request: NextRequest) {
  await clearPreviewCookie();
  const target = safePath(request.nextUrl.searchParams.get("to"));
  return NextResponse.redirect(new URL(target, request.url));
}
