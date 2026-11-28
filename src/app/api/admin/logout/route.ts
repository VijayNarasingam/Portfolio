import { NextRequest } from "next/server";
import { handleApiError, noStoreJson } from "@/lib/api";
import { clearSessionCookies, destroySession, getSession } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (session) {
      await logAudit({
        adminId: session.admin.id,
        action: "logout",
        entity: "auth",
        entityId: session.admin.id,
        request,
      });
      await destroySession();
    } else {
      await clearSessionCookies();
    }

    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
