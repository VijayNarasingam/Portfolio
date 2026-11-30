import { NextRequest } from "next/server";
import { and, eq, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { projectSchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

async function uniqueSlug(base: string, excludeId: string) {
  const root = slugify(base) || "project";
  let candidate = root;
  let suffix = 2;

  for (;;) {
    const [row] = await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.slug, candidate), ne(projects.id, excludeId)))
      .limit(1);
    if (!row) return candidate;
    candidate = `${root}-${suffix}`;
    suffix += 1;
  }
}

export async function GET(request: NextRequest, { params }: Params) {
  try {
    await requireAdminApi(request, { csrf: false });
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Project not found.");

    const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!project) throw new ApiError(404, "NOT_FOUND", "Project not found.");
    return noStoreJson({ project });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Project not found.");

    const [existing] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Project not found.");

    const payload = await parseBody(request, projectSchema);
    const now = new Date();
    const slug = await uniqueSlug(payload.slug || payload.title, id);
    const isPublished = payload.status === "published";

    const [project] = await db
      .update(projects)
      .set({
        slug,
        title: payload.title,
        summary: payload.summary,
        description: payload.description,
        category: payload.category,
        year: payload.year,
        thumbnailId: payload.thumbnailId ?? null,
        screenshots: payload.screenshots,
        techStack: payload.techStack,
        githubUrl: payload.githubUrl,
        liveUrl: payload.liveUrl,
        featured: payload.featured,
        status: payload.status,
        sortOrder: payload.sortOrder,
        publishedAt:
          isPublished ? existing.publishedAt ?? now : null,
        updatedAt: now,
      })
      .where(eq(projects.id, id))
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "update",
      entity: "project",
      entityId: id,
      metadata: { title: project.title },
      request,
    });

    revalidatePublic(["/projects", `/projects/${slug}`, `/projects/${existing.slug}`]);
    return noStoreJson({ ok: true, project });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Project not found.");

    const [existing] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Project not found.");

    await db.delete(projects).where(eq(projects.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "project",
      entityId: id,
      metadata: { title: existing.title },
      request,
    });

    revalidatePublic(["/projects", `/projects/${existing.slug}`]);
    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
