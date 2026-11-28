import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson, parseBody } from "@/lib/api";
import { contactSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { getIpHash, getUserAgent } from "@/lib/auth/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const ipHash = getIpHash(request);
    const limit = await checkRateLimit(`contact:${ipHash}`, 5, 60 * 30);

    if (!limit.allowed) {
      throw new ApiError(
        429,
        "RATE_LIMITED",
        `Too many messages sent. Please try again in ${Math.ceil(limit.retryAfter / 60)} minutes.`,
      );
    }

    const payload = await parseBody(request, contactSchema);

    // Honeypot: bots fill hidden fields, humans never see them.
    if ((payload.website ?? "").trim()) {
      return noStoreJson({ ok: true });
    }

    await db.insert(contactMessages).values({
      name: payload.name,
      email: payload.email.toLowerCase(),
      subject: payload.subject,
      message: payload.message,
      ipHash,
      userAgent: getUserAgent(request).slice(0, 500),
    });

    return noStoreJson({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
