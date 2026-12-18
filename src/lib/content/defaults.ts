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
import { HERO_FIRST, PAGE_DEFAULTS } from "./pageDefaults";
import { WORD_DEFAULTS, WORD_KEYS } from "./wordDefaults";

/**
 * What the website shows until an admin saves something different. The admin
 * editor opens with these values already filled in, so nothing starts empty.
 * Safe to import from both server and client code.
 */
export const DEFAULTS = {
  ...PAGE_DEFAULTS,
  ...WORD_DEFAULTS,
  company: {
    ...COMPANY,
    addressFormatted: [...COMPANY.addressFormatted],
    logo: "/images/merrix-logo.png",
  },
  navigation: {
    links: NAV_LINKS,
    business: BUSINESS_LINKS,
    about: [
      { label: "About Us", href: "/about" },
      { label: "Quality", href: "/quality" },
      { label: "Responsibility", href: "/responsibility" },
    ],
    ctaLabel: "Partner With Us",
    ctaHref: "/contact",
  },
  hero: {
    ...HERO_FIRST,
    slides: HERO_SLIDES.map((slide, i) => ({
      ...slide,
      button: "Know More",
      button2: "Our Products",
      href2: "/products",
      image: ["/images/hero-slide-family.jpg", "/images/hero-slide-doctor.jpg", "/images/hero-slide-pharmacy.jpg"][i] ?? "",
    })),
    stats: GLOBAL_STATS,
    cards: [
      { title: "Our Products", text: "Explore our range", href: "/products", icon: "flask" },
      { title: "Partner With Us", text: "Distribution enquiries", href: "/contact", icon: "handshake" },
      { title: "Quality", text: "Documented standards", href: "/quality", icon: "shield" },
    ],
  },
  coreServices: { items: CORE_SERVICES },
  therapies: { heading: "Therapies We Are Present In", items: THERAPIES },
  findOutMore: { heading: "Find Out More", readMore: "Read More", items: FIND_OUT_MORE },
  insights: {
    items: LATEST_INSIGHTS,
    moreTitle: "More Press Releases",
    contactTitle: "Media enquiries",
    contactText: "For more details about this announcement, please write to us.",
    contactButton: "Contact Our Team",
    contactHref: "/contact",
  },
  partners: { show: "yes", heading: "Our Quality Standards", items: QUALITY_PARTNERS },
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
  const words = WORD_KEYS.includes(key);
  for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
    if (words && (v === "" || (Array.isArray(v) && v.length === 0))) continue;
    if (k in base && v !== undefined && v !== null) out[k] = v;
  }
  return out as ContentMap[K];
}
