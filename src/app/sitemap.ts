import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { getCustomPages } from "@/lib/custom-pages";
import { getContent } from "@/lib/content/load";
import { isSampleNews } from "@/lib/content/sample-news";
import { absoluteUrl } from "@/lib/site-url";

const PAGES = [
  "/",
  "/about",
  "/products",
  "/services",
  "/rd",
  "/quality",
  "/responsibility",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/disclaimer",
];

/** /sitemap.xml: every public page. Products and news added in the admin panel appear by themselves. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ products }, news, pages] = await Promise.all([getCatalog(), getContent("insights"), getCustomPages()]);

  return [
    ...PAGES.map((path) => ({ url: absoluteUrl(path) })),
    ...pages.map((page) => ({ url: absoluteUrl(`/${page.slug}`) })),
    ...products.map((product) => ({
      url: absoluteUrl(`/products/${encodeURIComponent(product.id)}`),
      images: (product.images ?? []).map(absoluteUrl),
    })),
    ...news.items
      .filter((item) => !isSampleNews(item))
      .map((item) => ({ url: absoluteUrl(`/news/${item.slug}`) })),
  ];
}
