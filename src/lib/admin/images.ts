import "server-only";
import type { ProductImage } from "./types";
import { isFileId, isOwnImageUrl } from "@/lib/imagekit";

/** Reads the hidden "images" field and keeps only images that are really ours. */
export function parseImages(raw: FormDataEntryValue | null, max: number): ProductImage[] | null {
  if (typeof raw !== "string" || !raw) return [];
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list) || list.length > max) return null;
    const clean: ProductImage[] = [];
    for (const item of list) {
      if (
        item &&
        typeof item.url === "string" &&
        typeof item.fileId === "string" &&
        isOwnImageUrl(item.url) &&
        isFileId(item.fileId)
      ) {
        clean.push({ url: item.url, fileId: item.fileId });
      } else {
        return null;
      }
    }
    return clean;
  } catch {
    return null;
  }
}
