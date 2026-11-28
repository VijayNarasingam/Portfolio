import { NextRequest } from "next/server";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { setPreviewCookie } from "@/lib/preview";
import { previewStartSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, previewStartSchema);
    await setPreviewCookie(session.admin.id);

    return noStoreJson({ ok: true, url: payload.to });
  } catch (error) {
    return handleApiError(error);
  }
}
