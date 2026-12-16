import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";

/**
 * /robots.txt. The admin area is deliberately not listed here: this file is
 * public, and those pages already tell search engines not to index them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
