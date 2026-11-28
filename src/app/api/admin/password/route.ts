import { NextRequest } from "next/server";
import { and, eq, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminSessions, adminUsers } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { passwordChangeSchema } from "@/lib/validation/schemas";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);
    const payload = await parseBody(request, passwordChangeSchema);

    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.id, session.admin.id))
      .limit(1);

    if (!admin) {
      throw new ApiError(401, "UNAUTHORIZED", "Your session is no longer valid.");
    }

    const valid = await verifyPassword(payload.currentPassword, admin.passwordHash);
    if (!valid) {
      throw new ApiError(400, "INVALID_PASSWORD", "Your current password is incorrect.");
    }

    await db
      .update(adminUsers)
      .set({
        passwordHash: await hashPassword(payload.newPassword),
        passwordChangedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(adminUsers.id, admin.id));

    // Invalidate every other session while keeping the current one signed in.
    await db
      .delete(adminSessions)
      .where(
        and(
          eq(adminSessions.adminId, admin.id),
          ne(adminSessions.id, session.session.id),
        ),
      );

    await logAudit({
      adminId: admin.id,
      action: "password_changed",
      entity: "admin",
      entityId: admin.id,
      request,
    });

    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
