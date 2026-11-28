import { NextRequest } from "next/server";
import { count, desc, eq, like, and } from "drizzle-orm";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { handleApiError, noStoreJson } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const search = searchParams.get("search") || "";
    const limit = Math.min(
      parseInt(searchParams.get("limit") ?? "25", 10) || 25,
      100,
    );
    const offset = parseInt(searchParams.get("offset") ?? "0", 10) || 0;

    const conditions: Array<Parameters<typeof and>[0]> = [];
    if (status) {
      conditions.push(
        eq(contactMessages.status, status as "new" | "read" | "replied" | "archived"),
      );
    }
    if (search) {
      conditions.push(like(contactMessages.name, `%${search}%`));
    }

    const where = conditions.length ? and(...conditions) : undefined;

    const [messages, totalRows] = await Promise.all([
      db
        .select()
        .from(contactMessages)
        .where(where)
        .orderBy(desc(contactMessages.createdAt))
        .limit(limit)
        .offset(offset),
      db.select({ count: count() }).from(contactMessages).where(where),
    ]);

    return noStoreJson({
      messages,
      total: Number(totalRows[0]?.count ?? 0),
      limit,
      offset,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
