import { NextRequest } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  experiences,
  profiles,
  projects,
  services,
  siteSettings,
  skills,
  socialLinks,
} from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const publishSchema = z.object({
  scope: z.enum(["all", "profile", "settings"]).default("all"),
});

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const { scope } = await parseBody(request, publishSchema);
    const now = new Date();

    if (scope === "profile" || scope === "all") {
      const [row] = await db.select().from(profiles).where(eq(profiles.id, 1)).limit(1);
      if (row) {
        await db
          .update(profiles)
          .set({ published: row.draft, publishedAt: now, updatedAt: now })
          .where(eq(profiles.id, 1));
      }
    }

    if (scope === "settings" || scope === "all") {
      const [row] = await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.id, 1))
        .limit(1);
      if (row) {
        await db
          .update(siteSettings)
          .set({ published: row.draft, publishedAt: now, updatedAt: now })
          .where(eq(siteSettings.id, 1));
      }
    }

    if (scope === "all") {
      await Promise.all([
        db
          .update(projects)
          .set({ status: "published", publishedAt: now, updatedAt: now })
          .where(eq(projects.status, "draft")),
        db
          .update(experiences)
          .set({ status: "published", publishedAt: now, updatedAt: now })
          .where(eq(experiences.status, "draft")),
        db
          .update(skills)
          .set({ status: "published", updatedAt: now })
          .where(eq(skills.status, "draft")),
        db
          .update(socialLinks)
          .set({ status: "published", updatedAt: now })
          .where(eq(socialLinks.status, "draft")),
        db
          .update(services)
          .set({ status: "published", updatedAt: now })
          .where(eq(services.status, "draft")),
      ]);
    }

    await logAudit({
      adminId: session.admin.id,
      action: "publish",
      entity: "site",
      entityId: scope,
      metadata: { scope },
      request,
    });

    revalidatePublic();
    return noStoreJson({ ok: true, scope, publishedAt: now.toISOString() });
  } catch (error) {
    return handleApiError(error);
  }
}
