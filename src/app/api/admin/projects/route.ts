import { NextRequest } from "next/server";
import { asc, desc, eq, and, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { projectSchema } from "@/lib/validation/schemas";
import { slugify } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function uniqueSlug(base: string, excludeId?: string) {
  const root = slugify(base) || "project";
  let candidate = root;
  let suffix = 2;

  for (;;) {
    const [row] = await db
      .select({ id: projects.id })
      .from(projects)
      .where(
        excludeId
          ? and(eq(projects.slug, candidate), ne(projects.id, excludeId))
          : eq(projects.slug, candidate),
      )
      .limit(1);

    if (!row) return candidate;
    candidate = `${root}-${suffix}`;
    suffix += 1;
  }
}

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const rows = await db
      .select()
      .from(projects)
      .orderBy(asc(projects.sortOrder), desc(projects.createdAt));
    return noStoreJson({ projects: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, projectSchema);
    const now = new Date();
    const slug = await uniqueSlug(payload.slug || payload.title);
    const isPublished = payload.status === "published";

    const [project] = await db
      .insert(projects)
      .values({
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
        publishedAt: isPublished ? now : null,
        updatedAt: now,
      })
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "create",
      entity: "project",
      entityId: project.id,
      metadata: { title: project.title },
      request,
    });

    revalidatePublic(["/projects", `/projects/${slug}`]);
    return noStoreJson({ ok: true, project }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
