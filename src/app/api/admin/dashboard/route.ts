import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { profiles, siteSettings } from "@/lib/db/schema";
import { handleApiError, noStoreJson } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const [[profile], [settings]] = await Promise.all([
      db.select().from(profiles).where(eq(profiles.id, 1)).limit(1),
      db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
    ]);
    return noStoreJson({ profile, settings });
  } catch (error) {
    return handleApiError(error);
  }
}
