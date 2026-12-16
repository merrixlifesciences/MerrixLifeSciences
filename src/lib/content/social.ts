import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/site-url";

/**
 * The canonical address of a page and what shows when its link is shared.
 * Next.js replaces these objects per page rather than merging them, so every
 * page gets the full set.
 */
export function social({
  path,
  title,
  description,
  siteName,
  image,
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  siteName: string;
  image?: string;
  type?: "website" | "article";
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const images = [image || SHARE_IMAGE];
  return {
    alternates: { canonical: path },
    openGraph: { type, siteName, locale: "en_IN", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
