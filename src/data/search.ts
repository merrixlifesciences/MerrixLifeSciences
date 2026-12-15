import type { ProductRecord } from "@/data/site";
import type { ContentMap } from "@/lib/content/defaults";

export interface SearchEntry {
  title: string;
  href: string;
  group: "Product" | "Category" | "Service" | "Page" | "News";
  /** Extra words that should find this entry. */
  keywords: string;
}

const PAGES: Array<[title: string, href: string, keywords: string]> = [
  ["About Us", "/about", "company vision values merrixology who we are delhi"],
  ["Products", "/products", "medicines portfolio catalogue catalog"],
  ["Services", "/services", "what we offer"],
  ["R&D and Innovation", "/rd", "research development formulation technology"],
  ["Quality", "/quality", "gmp iso who cdsco batch traceability stability"],
  ["Responsibility", "/responsibility", "environment governance patient safety esg"],
  ["Careers", "/careers", "jobs openings hiring vacancy apply resume"],
  [
    "Contact Us",
    "/contact",
    "phone email address enquiry inquiry side effect adverse event complaint",
  ],
  ["Privacy Policy", "/privacy-policy", "data personal information"],
  ["Disclaimer", "/disclaimer", "legal terms"],
];

const INDEX: SearchEntry[] = [
  ...PAGES.map(
    ([title, href, keywords]): SearchEntry => ({
      title,
      href,
      group: "Page",
      keywords,
    })
  ),
];

/** Search entries for the products, categories, services and news currently on the website. */
export function catalogSearchEntries(
  products: ProductRecord[],
  categories: { id: string; label: string; text: string }[],
  content: Pick<ContentMap, "coreServices" | "insights">
): SearchEntry[] {
  return [
    ...content.coreServices.items.map(
      (service): SearchEntry => ({
        title: service.title,
        href: service.href,
        group: "Service",
        keywords: service.description,
      })
    ),
    ...content.insights.items.map(
      (news): SearchEntry => ({
        title: news.title,
        href: `/news/${news.slug}`,
        group: "News",
        keywords: `${news.tag} ${news.summary}`,
      })
    ),
    ...products.map(
      (product): SearchEntry => ({
        title: product.name,
        href: `/products/${product.id}`,
        group: "Product",
        keywords: [
          product.id,
          product.categoryLabel,
          product.dosageForm,
          product.packSize,
          product.description,
          ...(product.sizes ?? []),
          ...(product.highlights ?? []),
          ...(product.extraDetails ?? []).map((d) => `${d.label} ${d.value}`),
        ].join(" "),
      })
    ),
    ...categories.map(
      (category): SearchEntry => ({
        title: category.label,
        href: `/products?category=${category.id}#catalog`,
        group: "Category",
        keywords: category.text,
      })
    ),
  ];
}

/** Entries holding every typed word; matches in the title come first. */
export function searchSite(
  query: string,
  catalogEntries: SearchEntry[] = [],
  limit = 8
): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  return [...catalogEntries, ...INDEX].map((entry) => {
    const title = entry.title.toLowerCase();
    const all = `${title} ${entry.group} ${entry.keywords}`.toLowerCase();
    if (!words.every((word) => all.includes(word))) return null;
    return { entry, score: words.filter((word) => title.includes(word)).length };
  })
    .filter((match) => match !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((match) => match.entry);
}
