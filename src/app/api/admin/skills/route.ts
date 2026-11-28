import { NextRequest } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { skills } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { skillSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const rows = await db
      .select()
      .from(skills)
      .orderBy(asc(skills.sortOrder), asc(skills.name));
    return noStoreJson({ skills: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, skillSchema);
    const now = new Date();

    const [skill] = await db
      .insert(skills)
      .values({
        name: payload.name,
        category: payload.category,
        level: payload.level ?? null,
        icon: payload.icon,
        color: payload.color,
        status: payload.status,
        sortOrder: payload.sortOrder,
        updatedAt: now,
      })
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "create",
      entity: "skill",
      entityId: skill.id,
      metadata: { name: skill.name },
      request,
    });

    revalidatePublic(["/skills"]);
    return noStoreJson({ ok: true, skill }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
