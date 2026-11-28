import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { services } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { revalidatePublic } from "@/lib/revalidate";
import { serviceSchema } from "@/lib/validation/schemas";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Service not found.");

    const [existing] = await db.select().from(services).where(eq(services.id, id)).limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Service not found.");

    const payload = await parseBody(request, serviceSchema);
    const [service] = await db
      .update(services)
      .set(payload)
      .where(eq(services.id, id))
      .returning();

    await logAudit({
      adminId: session.admin.id,
      action: "update",
      entity: "service",
      entityId: id,
      metadata: { title: service.title },
      request,
    });

    revalidatePublic(["/services"]);
    return noStoreJson({ ok: true, service });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Service not found.");

    const [existing] = await db.select().from(services).where(eq(services.id, id)).limit(1);
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Service not found.");

    await db.delete(services).where(eq(services.id, id));

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "service",
      entityId: id,
      metadata: { title: existing.title },
      request,
    });

    revalidatePublic(["/services"]);
    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
