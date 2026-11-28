import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { skills } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { skillSchema } from "@/lib/validation/schemas";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Skill not found.");

    const [existing] = await db.select().from(skills).where(eq(skills.id, id)).limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Skill not found.");

    const payload = await parseBody(request, skillSchema);
    const [skill] = await db
      .update(skills)
      .set({
        name: payload.name,
        category: payload.category,
        level: payload.level ?? null,
        icon: payload.icon,
        color: payload.color,
        status: payload.status,
        sortOrder: payload.sortOrder,
        updatedAt: new Date(),
      })
      .where(eq(skills.id, id))
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "update",
      entity: "skill",
      entityId: id,
      metadata: { name: skill.name },
      request,
    });

    revalidatePublic(["/skills"]);
    return noStoreJson({ ok: true, skill });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Skill not found.");

    const [existing] = await db.select().from(skills).where(eq(skills.id, id)).limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Skill not found.");

    await db.delete(skills).where(eq(skills.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "skill",
      entityId: id,
      metadata: { name: existing.name },
      request,
    });

    revalidatePublic(["/skills"]);
    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
