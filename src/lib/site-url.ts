/** The website's public address, used in the sitemap, canonical links and share previews. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.merrixlifesciences.com").replace(/\/+$/, "");

/** A path or an already complete address, as a complete address. */
export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).toString();

/** Shown when a link to the site is shared (1200 x 630). */
export const SHARE_IMAGE = "/images/og.jpg";
