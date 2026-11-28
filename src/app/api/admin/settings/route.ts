import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { settingsSchema } from "@/lib/validation/schemas";
import { mergeSettings } from "@/lib/content/get-site-content";
import type { SiteSettings } from "@/lib/content/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const [row] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, 1))
      .limit(1);

    return noStoreJson({
      draft: mergeSettings(row?.draft),
      updatedAt: row?.updatedAt ?? null,
      publishedAt: row?.publishedAt ?? null,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, settingsSchema);
    const now = new Date();

    // Normalise ordering before saving so the public site renders predictably.
    const sections = [...payload.sections]
      .sort((a, b) => a.order - b.order)
      .map((section, index) => ({ ...section, order: index + 1 }));

    const draft: SiteSettings = {
      ...payload,
      sections,
    };

    const [row] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, 1))
      .limit(1);

    if (row) {
      await db.update(siteSettings).set({ draft, updatedAt: now }).where(eq(siteSettings.id, 1));
    } else {
      await db.insert(siteSettings).values({
        id: 1,
        draft,
        published: draft,
        updatedAt: now,
        publishedAt: now,
      });
    }

    await logAudit({
      adminId: session.admin.id,
      action: "update",
      entity: "settings",
      entityId: "1",
      request,
    });

    revalidatePublic();
    return noStoreJson({ ok: true, draft, updatedAt: now.toISOString() });
  } catch (error) {
    return handleApiError(error);
  }
}
