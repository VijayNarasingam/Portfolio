import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { socialLinks } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { socialLinkSchema } from "@/lib/validation/schemas";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Social link not found.");

    const [existing] = await db
      .select()
      .from(socialLinks)
      .where(eq(socialLinks.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Social link not found.");

    const payload = await parseBody(request, socialLinkSchema);
    const [social] = await db
      .update(socialLinks)
      .set(payload)
      .where(eq(socialLinks.id, id))
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "update",
      entity: "social_link",
      entityId: id,
      metadata: { platform: social.platform },
      request,
    });

    revalidatePublic();
    return noStoreJson({ ok: true, social });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Social link not found.");

    const [existing] = await db
      .select()
      .from(socialLinks)
      .where(eq(socialLinks.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Social link not found.");

    await db.delete(socialLinks).where(eq(socialLinks.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "social_link",
      entityId: id,
      metadata: { platform: existing.platform },
      request,
    });

    revalidatePublic();
    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
