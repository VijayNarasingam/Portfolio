import { NextRequest } from "next/server";
import { count, desc, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  contactMessages,
  experiences,
  mediaAssets,
  projects,
  skills,
} from "@/lib/db/schema";
import { handleApiError, noStoreJson } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });

    const [projectStats, skillStats, experienceStats, messageStats, mediaStats] =
      await Promise.all([
        db
          .select({
            total: count(),
            published: sql<number>`count(*) filter (where ${projects.status} = 'published')`,
            draft: sql<number>`count(*) filter (where ${projects.status} = 'draft')`,
          })
          .from(projects),
        db.select({ total: count() }).from(skills),
        db.select({ total: count() }).from(experiences),
        db.select({ total: count() }).from(contactMessages),
        db.select({ total: count() }).from(mediaAssets),
      ]);

    const now = new Date();
    const recentMessages = await db
      .select({
        id: contactMessages.id,
        name: contactMessages.name,
        email: contactMessages.email,
        subject: contactMessages.subject,
        status: contactMessages.status,
        createdAt: contactMessages.createdAt,
      })
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
      .limit(5);

    return noStoreJson({
      projectStats,
      skillStats,
      experienceStats,
      messageStats,
      mediaStats,
      recentMessages,
      generatedAt: now.toISOString(),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
