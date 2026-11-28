import { db } from "@/lib/db";
import { auditLogs } from "@/lib/db/schema";
import { getIpHash } from "./request";

type AuditInput = {
  adminId: string | null;
  action: string;
  entity?: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  request?: Request;
};

export async function logAudit({
  adminId,
  action,
  entity = "",
  entityId = "",
  metadata = {},
  request,
}: AuditInput) {
  try {
    await db.insert(auditLogs).values({
      adminId,
      action,
      entity,
      entityId,
      metadata,
      ipHash: request ? getIpHash(request) : null,
    });
  } catch (error) {
    // Audit logging must never break the primary action.
    console.error("[audit] Failed to write audit log:", error);
  }
}
