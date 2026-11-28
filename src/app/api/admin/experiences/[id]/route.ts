import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { experiences } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { experienceSchema } from "@/lib/validation/schemas";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Experience not found.");

    const [existing] = await db
      .select()
      .from(experiences)
      .where(eq(experiences.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Experience not found.");

    const payload = await parseBody(request, experienceSchema);
    const now = new Date();
    const isPublished = payload.status === "published";

    const [experience] = await db
      .update(experiences)
      .set({
        company: payload.company,
        role: payload.role,
        location: payload.location,
        startDate: payload.startDate,
        endDate: payload.endDate,
        isCurrent: payload.isCurrent,
        description: payload.description,
        responsibilities: payload.responsibilities,
        technologies: payload.technologies,
        companyLogoId: payload.companyLogoId ?? null,
        companyImageId: payload.companyImageId ?? null,
        status: payload.status,
        sortOrder: payload.sortOrder,
        publishedAt:
          isPublished ? existing.publishedAt ?? now : null,
        updatedAt: now,
      })
      .where(eq(experiences.id, id))
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "update",
      entity: "experience",
      entityId: id,
      metadata: { company: experience.company },
      request,
    });

    revalidatePublic(["/experience"]);
    return noStoreJson({ ok: true, experience });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Experience not found.");

    const [existing] = await db
      .select()
      .from(experiences)
      .where(eq(experiences.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Experience not found.");

    await db.delete(experiences).where(eq(experiences.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "experience",
      entityId: id,
      metadata: { company: existing.company },
      request,
    });

    revalidatePublic(["/experience"]);
    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
