import { NextRequest } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { socialLinks } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { socialLinkSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const rows = await db
      .select()
      .from(socialLinks)
      .orderBy(asc(socialLinks.sortOrder));
    return noStoreJson({ socialLinks: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, socialLinkSchema);

    const [social] = await db.insert(socialLinks).values(payload).returning();

    await logAudit({
      adminId: session.admin.id,
      action: "create",
      entity: "social_link",
      entityId: social.id,
      metadata: { platform: social.platform },
      request,
    });

    revalidatePublic();
    return noStoreJson({ ok: true, social }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
