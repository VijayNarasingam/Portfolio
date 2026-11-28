import { handleApiError, noStoreJson } from "@/lib/api";
import { getSession } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return noStoreJson({ authenticated: false }, { status: 401 });
    }

    return noStoreJson({
      authenticated: true,
      admin: session.admin,
      csrfToken: session.session.csrfToken,
      expiresAt: session.session.expiresAt,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
