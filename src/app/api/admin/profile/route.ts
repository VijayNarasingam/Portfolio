import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { profiles } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { profileSchema } from "@/lib/validation/schemas";
import { mergeProfile } from "@/lib/content/get-site-content";
import type { ProfileContent } from "@/lib/content/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const [row] = await db.select().from(profiles).where(eq(profiles.id, 1)).limit(1);

    return noStoreJson({
      draft: mergeProfile(row?.draft),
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
    const payload = await parseBody(request, profileSchema);
    const now = new Date();
    const draft: ProfileContent = {
      ...payload,
      background: payload.background ?? "",
      careerGoals: payload.careerGoals ?? "",
      resumeUrl: payload.resumeUrl ?? "/resume",
      interests: payload.interests ?? [],
      profileInfo: payload.profileInfo ?? [],
    };

    const [row] = await db.select().from(profiles).where(eq(profiles.id, 1)).limit(1);

    if (row) {
      await db.update(profiles).set({ draft, updatedAt: now }).where(eq(profiles.id, 1));
    } else {
      await db.insert(profiles).values({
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
      entity: "profile",
      entityId: "1",
      request,
    });

    revalidatePublic(["/about", "/resume"]);
    return noStoreJson({ ok: true, draft, updatedAt: now.toISOString() });
  } catch (error) {
    return handleApiError(error);
  }
}
