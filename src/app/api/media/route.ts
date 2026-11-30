import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";
import { ApiError, handleApiError, noStoreJson } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth/session";
import { logAudit } from "@/lib/auth/audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_MEDIA_SIZE = 10 * 1024 * 1024;
const ALLOWED_MIME = ["image/webp", "image/png", "image/jpeg", "image/gif", "image/avif"];

function getImageDimensions(buffer: Buffer, mimeType: string): { width: number; height: number } | null {
  try {
    if (mimeType === "image/png" && buffer.length > 16) {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      if (width > 0 && height > 0) return { width, height };
    }
    if ((mimeType === "image/jpeg" || mimeType === "image/jpg") && buffer.length > 2) {
      if (buffer[0] === 0xff && buffer[1] === 0xd8) {
        let offset = 2;
        while (offset < buffer.length) {
          const marker = buffer.readUInt16BE(offset);
          if (marker === 0xffc0 || marker === 0xffc2) {
            const height = buffer.readUInt16BE(offset + 5);
            const width = buffer.readUInt16BE(offset + 7);
            if (width > 0 && height > 0) return { width, height };
            break;
          }
          const segmentLength = buffer.readUInt16BE(offset + 2);
          offset += segmentLength + 2;
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAdminApi(request);

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.startsWith("multipart/form-data")) {
      throw new ApiError(400, "INVALID_CONTENT_TYPE", "Content-Type must be multipart/form-data.");
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      throw new ApiError(400, "MISSING_FILE", "A file field named 'file' is required.");
    }

    const altRaw = formData.get("alt");
    const alt = typeof altRaw === "string" ? altRaw : file.name;

    if (!ALLOWED_MIME.includes(file.type)) {
      throw new ApiError(
        400,
        "UNSUPPORTED_MEDIA",
        "Unsupported file type. Use PNG, JPG, WebP, GIF, or AVIF images.",
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (buffer.length > MAX_MEDIA_SIZE) {
      throw new ApiError(413, "FILE_TOO_LARGE", "File is too large. Maximum size is 10 MB.");
    }

    const id = crypto.randomUUID();
    const dimensions = getImageDimensions(buffer, file.type);

    const [asset] = await db
      .insert(mediaAssets)
      .values({
        id,
        filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
        mimeType: file.type,
        size: buffer.length,
        width: dimensions?.width ?? null,
        height: dimensions?.height ?? null,
        alt,
        data: buffer,
      })
      .returning({
        id: mediaAssets.id,
        filename: mediaAssets.filename,
        mimeType: mediaAssets.mimeType,
        size: mediaAssets.size,
        width: mediaAssets.width,
        height: mediaAssets.height,
        alt: mediaAssets.alt,
        createdAt: mediaAssets.createdAt,
      });

    await logAudit({
      adminId: session.admin.id,
      action: "upload_media",
      entity: "media",
      entityId: asset.id,
      metadata: { filename: asset.filename, size: asset.size },
      request,
    });

    return noStoreJson({ ok: true, media: asset }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}

