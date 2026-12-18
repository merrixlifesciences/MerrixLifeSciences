/** Shared by the admin panel and the website. Safe to import from server and client code. */

export interface PageSection {
  heading: string;
  /** Paragraphs separated by a blank line. Links as [words](address). */
  text: string;
  points: string[];
}

export const PAGE_MENUS = ["none", "about", "main"] as const;
export type PageMenu = (typeof PAGE_MENUS)[number];
export const PAGE_STATUSES = ["draft", "published"] as const;

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  intro: string | null;
  banner_url: string | null;
  banner_file_id: string | null;
  sections: PageSection[];
  status: (typeof PAGE_STATUSES)[number];
  menu: PageMenu;
  menu_label: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

/** Addresses the website already uses. A new page cannot take one of these. */
export const RESERVED_SLUGS = new Set([
  "about", "products", "services", "rd", "quality", "responsibility", "careers", "contact",
  "news", "admin", "api", "privacy-policy", "disclaimer", "sitemap", "robots", "icon", "images",
  "none", "login", "_next", "favicon",
]);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "";

/**
 * The text sections of a page, from the admin form (a JSON list). Empty sections are dropped.
 * null = the data is not valid.
 */
export function cleanSections(raw: unknown): PageSection[] | null {
  let list: unknown = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw || "[]");
    } catch {
      return null;
    }
  }
  if (!Array.isArray(list) || list.length > 60) return null;
  const out: PageSection[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") return null;
    const { heading, text, points } = item as { heading?: unknown; text?: unknown; points?: unknown };
    const h = clean(heading, 120);
    const t = clean(text, 6000);
    const p = (Array.isArray(points) ? points : [])
      .map((x) => clean(x, 300))
      .filter(Boolean);
    if (p.length > 20) return null;
    if (!h && !t && p.length === 0) continue;
    out.push({ heading: h, text: t, points: p });
  }
  return out.length > 30 ? null : out;
}
