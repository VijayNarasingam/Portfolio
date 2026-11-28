import { NextRequest } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { serviceSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdminApi(request, { csrf: false });
    const rows = await db
      .select()
      .from(services)
      .orderBy(asc(services.sortOrder));
    return noStoreJson({ services: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, serviceSchema);
    const [service] = await db.insert(services).values(payload).returning();

    await logAudit({
      adminId: session.admin.id,
      action: "create",
      entity: "service",
      entityId: service.id,
      metadata: { title: service.title },
      request,
    });

    revalidatePublic(["/services"]);
    return noStoreJson({ ok: true, service }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
