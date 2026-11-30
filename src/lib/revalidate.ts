import { revalidatePath, revalidateTag } from "next/cache";

/**
 * Revalidate cached public site data and route caches immediately after an
 * admin mutation so visitors see updated content on the next request.
 */
export function revalidatePublic(paths: string[] = ["/"]) {
  try {
    revalidateTag("site-data", { expire: 0 });
    revalidatePath("/", "layout");
    for (const path of paths) {
      revalidatePath(path);
    }
  } catch (error) {
    console.error("[revalidate] Failed to revalidate public paths:", error);
  }
}
