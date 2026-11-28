import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { mediaAssets } from "@/lib/db/schema";

export const runtime = "nodejs";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!UUID_RE.test(id)) {
    return new Response("Not found", { status: 404 });
  }

  const [asset] = await db
    .select({
      data: mediaAssets.data,
      mimeType: mediaAssets.mimeType,
      size: mediaAssets.size,
      filename: mediaAssets.filename,
    })
    .from(mediaAssets)
    .where(eq(mediaAssets.id, id))
    .limit(1);

  if (!asset) {
    return new Response("Not found", { status: 404 });
  }

  const body = new Uint8Array(asset.data);

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": asset.mimeType,
      "Content-Length": String(asset.size),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": `inline; filename="${asset.filename.replace(/["\\]/g, "")}"`,
    },
  });
}
