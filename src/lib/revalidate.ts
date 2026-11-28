import { revalidatePath } from "next/cache";

/**
 * Public pages are dynamic, but revalidation keeps the route cache and any
 * future static segments in sync immediately after an admin change.
 */
export function revalidatePublic(paths: string[] = ["/"]) {
  try {
    revalidatePath("/", "layout");
    for (const path of paths) {
      revalidatePath(path);
    }
  } catch (error) {
    console.error("[revalidate] Failed to revalidate public paths:", error);
  }
}
