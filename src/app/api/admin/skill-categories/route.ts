import { NextRequest } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { skillCategories, skills } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { skillCategorySchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const rows = await db
      .select()
      .from(skillCategories)
      .orderBy(asc(skillCategories.sortOrder), asc(skillCategories.name));
    return noStoreJson({ categories: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, skillCategorySchema);
    const name = payload.name;

    const [nameClash] = await db
      .select({ id: skillCategories.id })
      .from(skillCategories)
      .where(eq(skillCategories.name, name))
      .limit(1);
    if (nameClash) {
      throw new ApiError(409, "DUPLICATE", "A category with this name already exists.");
    }

    let slug = payload.slug || slugify(name);
    const [slugClash] = await db
      .select({ id: skillCategories.id })
      .from(skillCategories)
      .where(eq(skillCategories.slug, slug))
      .limit(1);
    if (slugClash) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

    const [category] = await db
      .insert(skillCategories)
      .values({ name, slug, sortOrder: payload.sortOrder })
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "create",
      entity: "skill_category",
      entityId: category.id,
      metadata: { name: category.name },
      request,
    });

    revalidatePublic(["/skills"]);
    return noStoreJson({ ok: true, category }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const id = request.nextUrl.searchParams.get("id");
    if (!id) throw new ApiError(400, "MISSING_ID", "Category id is required.");

    const [existing] = await db
      .select()
      .from(skillCategories)
      .where(eq(skillCategories.id, id))
      .limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Category not found.");

    const [inUse] = await db
      .select({ id: skills.id })
      .from(skills)
      .where(eq(skills.category, existing.name))
      .limit(1);
    if (inUse) {
      throw new ApiError(
        409,
        "IN_USE",
        "Move or delete the skills in this category before removing it.",
      );
    }

    await db.delete(skillCategories).where(eq(skillCategories.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "skill_category",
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
