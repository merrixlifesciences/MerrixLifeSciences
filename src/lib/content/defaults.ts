import {
  BUSINESS_LINKS,
  CAREERS_LIST,
  COMPANY,
  CORE_SERVICES,
  FIND_OUT_MORE,
  GLOBAL_STATS,
  HERO_SLIDES,
  LATEST_INSIGHTS,
  NAV_LINKS,
  QUALITY_PARTNERS,
  THERAPIES,
} from "@/data/site";
import { PAGE_DEFAULTS } from "./pageDefaults";

/**
 * What the website shows until an admin saves something different. The admin
 * editor opens with these values already filled in, so nothing starts empty.
 * Safe to import from both server and client code.
 */
export const DEFAULTS = {
  ...PAGE_DEFAULTS,
  company: {
    ...COMPANY,
    addressFormatted: [...COMPANY.addressFormatted],
    logo: "/images/merrix-logo.png",
  },
  navigation: {
    links: NAV_LINKS,
    business: BUSINESS_LINKS,
  },
  hero: {
    slides: HERO_SLIDES.map((slide) => ({ ...slide, button: "Know More", image: "" })),
    stats: GLOBAL_STATS,
    cards: [
      { title: "Our Products", text: "Explore our range", href: "/products", icon: "box" },
      { title: "Partner With Us", text: "Distribution enquiries", href: "/contact", icon: "handshake" },
      { title: "Quality", text: "Documented standards", href: "/quality", icon: "shield" },
    ],
  },
  coreServices: { items: CORE_SERVICES },
  therapies: { items: THERAPIES },
  findOutMore: { items: FIND_OUT_MORE },
  insights: { items: LATEST_INSIGHTS },
  partners: { show: "yes", items: QUALITY_PARTNERS },
  careers: { jobs: CAREERS_LIST },
};

export type ContentMap = typeof DEFAULTS;
export type ContentKey = keyof ContentMap;
export const CONTENT_KEYS = Object.keys(DEFAULTS) as ContentKey[];

export function isContentKey(key: string): key is ContentKey {
  return (CONTENT_KEYS as string[]).includes(key);
}

/** Saved values win; anything missing falls back to the default. */
export function mergeContent<K extends ContentKey>(key: K, saved: unknown): ContentMap[K] {
  const base = DEFAULTS[key] as Record<string, unknown>;
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base as ContentMap[K];
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
    if (k in base && v !== undefined && v !== null) out[k] = v;
  }
  return out as ContentMap[K];
}
