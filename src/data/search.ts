import {
  CORE_SERVICES,
  LATEST_INSIGHTS,
  PRODUCT_CATALOG,
  PRODUCT_CATEGORIES,
} from "@/data/site";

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
  ...PRODUCT_CATALOG.map(
    (product): SearchEntry => ({
      title: product.name,
      href: `/products/${product.id}`,
      group: "Product",
      keywords: `${product.id} ${product.categoryLabel} ${product.dosageForm} ${product.description}`,
    })
  ),
  ...PRODUCT_CATEGORIES.map(
    (category): SearchEntry => ({
      title: category.label,
      href: `/products?category=${category.id}#catalog`,
      group: "Category",
      keywords: category.text,
    })
  ),
  ...CORE_SERVICES.map(
    (service): SearchEntry => ({
      title: service.title,
      href: service.href,
      group: "Service",
      keywords: service.description,
    })
  ),
  ...PAGES.map(
    ([title, href, keywords]): SearchEntry => ({
      title,
      href,
      group: "Page",
      keywords,
    })
  ),
  ...LATEST_INSIGHTS.map(
    (news): SearchEntry => ({
      title: news.title,
      href: `/news/${news.slug}`,
      group: "News",
      keywords: `${news.tag} ${news.summary}`,
    })
  ),
];

/** Entries holding every typed word; matches in the title come first. */
export function searchSite(query: string, limit = 8): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  return INDEX.map((entry) => {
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
