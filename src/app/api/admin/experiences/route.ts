import { NextRequest } from "next/server";
import { asc, desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { experiences } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { experienceSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const rows = await db
      .select()
      .from(experiences)
      .orderBy(asc(experiences.sortOrder), desc(experiences.createdAt));
    return noStoreJson({ experiences: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, experienceSchema);
    const now = new Date();
    const isPublished = payload.status === "published";

    const [experience] = await db
      .insert(experiences)
      .values({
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
        publishedAt: isPublished ? now : null,
        updatedAt: now,
      })
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "create",
      entity: "experience",
      entityId: experience.id,
      metadata: { company: experience.company, role: experience.role },
      request,
    });

    revalidatePublic(["/experience"]);
    return noStoreJson({ ok: true, experience }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
