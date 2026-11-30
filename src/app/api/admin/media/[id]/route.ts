import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { mediaAltSchema } from "@/lib/validation/schemas";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

const mediaMetaColumns = {
  id: mediaAssets.id,
  filename: mediaAssets.filename,
  mimeType: mediaAssets.mimeType,
  size: mediaAssets.size,
  width: mediaAssets.width,
  height: mediaAssets.height,
  alt: mediaAssets.alt,
  createdAt: mediaAssets.createdAt,
};

export async function GET(request: NextRequest, { params }: Params) {
  try {
    await requireAdminApi(request, { csrf: false });
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Media not found.");

    const [asset] = await db
      .select(mediaMetaColumns)
      .from(mediaAssets)
      .where(eq(mediaAssets.id, id))
      .limit(1);

    if (!asset) throw new ApiError(404, "NOT_FOUND", "Media not found.");
    return noStoreJson({ media: asset });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Media not found.");

    const [existing] = await db
      .select({ id: mediaAssets.id, filename: mediaAssets.filename })
      .from(mediaAssets)
      .where(eq(mediaAssets.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Media not found.");

    await db.delete(mediaAssets).where(eq(mediaAssets.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete_media",
      entity: "media",
      entityId: id,
      metadata: { filename: existing.filename },
      request,
    });

    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Media not found.");

    const [existing] = await db
      .select({ id: mediaAssets.id })
      .from(mediaAssets)
      .where(eq(mediaAssets.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Media not found.");

    const payload = await parseBody(request, mediaAltSchema);

    const [asset] = await db
      .update(mediaAssets)
      .set({ alt: payload.alt })
      .where(eq(mediaAssets.id, id))
      .returning(mediaMetaColumns);

    await logAudit({
      adminId: session.admin.id,
      action: "update_media",
      entity: "media",
      entityId: id,
      metadata: { alt: payload.alt },
      request,
    });

    return noStoreJson({ ok: true, media: asset });
  } catch (error) {
    return handleApiError(error);
  }
}
