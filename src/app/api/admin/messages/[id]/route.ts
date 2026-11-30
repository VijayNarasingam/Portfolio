import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";
import { messageStatusSchema } from "@/lib/validation/schemas";
import { isUuid } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Message not found.");
    const payload = await parseBody(request, messageStatusSchema);

    const [message] = await db
      .update(contactMessages)
      .set({ status: payload.status })
      .where(eq(contactMessages.id, id))
      .returning();

    if (!message) throw new ApiError(404, "NOT_FOUND", "Message not found.");

    await logAudit({
      adminId: session.admin.id,
      action: "update_status",
      entity: "contact_message",
      entityId: id,
      metadata: { status: payload.status },
      request,
    });

    return noStoreJson({ ok: true, message });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const session = await requireAdminApi(request);
    const { id } = await params;
    if (!isUuid(id)) throw new ApiError(404, "NOT_FOUND", "Message not found.");

    const [message] = await db
      .delete(contactMessages)
      .where(eq(contactMessages.id, id))
      .returning();
    if (!message) throw new ApiError(404, "NOT_FOUND", "Message not found.");

    await logAudit({
      adminId: session.admin.id,
      action: "delete",
      entity: "contact_message",
      entityId: id,
      metadata: { name: message.name },
      request,
    });

    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
