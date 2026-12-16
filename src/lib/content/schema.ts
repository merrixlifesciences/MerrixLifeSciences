import type { ContentKey } from "./defaults";

/**
 * One description of every editable field. The admin form is generated from
 * it, and the server checks every save against it (unknown fields are dropped).
 * Safe to import from both server and client code.
 */
export type Field =
  | { type: "text" | "textarea" | "link" | "image"; name: string; label: string; hint?: string }
  | { type: "select"; name: string; label: string; options: string[]; hint?: string }
  | { type: "strings"; name: string; label: string; hint?: string }
  | {
      type: "list";
      name: string;
      label: string;
      /** Word for one row, e.g. "slide". */
      item: string;
      /** Field shown as the row's title when it is folded. */
      titleKey: string;
      fields: Field[];
      hint?: string;
      /** Optional: the row can be removed. Defaults to true. */
      canAdd?: boolean;
    };

export const text = (name: string, label: string, hint?: string): Field => ({ type: "text", name, label, hint });
export const area = (name: string, label: string, hint?: string): Field => ({ type: "textarea", name, label, hint });
export const link = (name: string, label: string, hint?: string): Field => ({ type: "link", name, label, hint });
export const image = (name: string, label: string, hint?: string): Field => ({ type: "image", name, label, hint });
export const select = (name: string, label: string, options: string[]): Field => ({ type: "select", name, label, options });
export const strings = (name: string, label: string, hint?: string): Field => ({ type: "strings", name, label, hint });
export const list = (
  name: string,
  label: string,
  item: string,
  titleKey: string,
  fields: Field[],
  hint?: string
): Field => ({ type: "list", name, label, item, titleKey, fields, hint });

export const THERAPY_ICON_OPTIONS = [
  "brain",
  "heart",
  "stomach",
  "bandage",
  "eye",
  "lungs",
  "female",
  "urinary",
  "cell",
  "skin",
  "shield",
  "kidneys",
  "pills",
];

export interface SectionDef {
  key: ContentKey;
  /** Slug of the website page this section belongs to (see PAGES). */
  page: string;
  label: string;
  help: string;
  /** Page of the website where the change shows. */
  view: string;
  fields: Field[];
}

export const SECTIONS: SectionDef[] = [
  {
    key: "company",
    page: "site",
    label: "Company and contact details",
    help: "Name, phone, email and address. Shown in the header, footer, Contact page and WhatsApp links.",
    view: "/contact",
    fields: [
      image("logo", "Logo", "Round logo shown in the menu, the mobile menu and on the home banner. Square picture works best, for example 400 x 400."),
      text("name", "Company name"),
      text("shortName", "Logo text: first part"),
      text("subtitle", "Logo text: second part"),
      text("phone", "Phone (as shown)"),
      text("phoneHref", "Phone link", "Example: tel:+918755264338"),
      text("email", "Email"),
      area("addressLine", "Address (one line)"),
      strings("addressFormatted", "Address (lines in the footer)", "One line per row."),
      area("tagline", "Tagline"),
      text("copyright", "Copyright line"),
    ],
  },
  {
    key: "navigation",
    page: "site",
    label: "Menu links",
    help: "Top menu and the Products drop-down. Every product category is listed in the drop-down by itself.",
    view: "/",
    fields: [
      list("links", "Main menu", "link", "label", [text("label", "Label"), link("href", "Opens")]),
      list("business", "Products drop-down", "link", "label", [text("label", "Label"), link("href", "Opens")]),
    ],
  },
  {
    key: "hero",
    page: "home",
    label: "Banner: text slides, cards and figures",
    help: "The slides after the first one, the three cards at their bottom, and the figures under the first photo.",
    view: "/",
    fields: [
      list("slides", "Slides", "slide", "title", [
        text("eyebrow", "Small heading"),
        text("title", "Title"),
        area("text", "Text"),
        text("button", "Button label"),
        link("href", "Button opens"),
        image("image", "Picture on the right", "Leave empty to show the company logo. Best size: square, for example 800 x 800."),
      ]),
      list("stats", "Figures under the banner", "figure", "label", [
        text("value", "Value"),
        text("label", "Label"),
        select("icon", "Icon", ["cube", "pin"]),
      ]),
      list("cards", "Cards at the bottom of the text slides", "card", "title", [
        text("title", "Title"),
        text("text", "Short line"),
        link("href", "Card opens"),
        select("icon", "Icon", ["box", "handshake", "shield", "bulb", "users", "truck", "heart", "pills", "phone", "mail", "pin"]),
      ]),
    ],
  },
  {
    key: "coreServices",
    page: "services",
    label: "Services in the menu",
    help: "Service names in the Services drop-down menu and in site search. The long text on the Services page itself comes in the next update.",
    view: "/services",
    fields: [
      list("items", "Services", "service", "title", [
        text("title", "Title"),
        area("description", "Description"),
        link("href", "Opens"),
      ]),
    ],
  },
  {
    key: "therapies",
    page: "home",
    label: "Therapy areas",
    help: "The therapy tiles with icons.",
    view: "/",
    fields: [
      list("items", "Therapy areas", "therapy area", "title", [
        text("title", "Name"),
        select("icon", "Icon", THERAPY_ICON_OPTIONS),
        link("href", "Opens"),
      ]),
    ],
  },
  {
    key: "findOutMore",
    page: "home",
    label: "Find out more (4 cards)",
    help: "The four photo cards near the bottom of the home page.",
    view: "/",
    fields: [
      list("items", "Cards", "card", "title", [
        text("title", "Title"),
        area("text", "Text"),
        image("image", "Photo", "Best size: 4:3, for example 1200 x 900."),
        link("href", "Opens"),
      ]),
    ],
  },
  {
    key: "insights",
    page: "news",
    label: "News",
    help: "Latest news on the home page and the news pages. Put a blank line between paragraphs in the full text.",
    view: "/news",
    fields: [
      list("items", "News posts", "post", "title", [
        text("slug", "Web address word", "Lowercase letters, numbers and dashes, for example new-launch. Do not change it after publishing."),
        text("tag", "Tag"),
        text("title", "Title"),
        area("summary", "Short summary"),
        image("image", "Photo"),
        text("date", "Date shown", "For example: November 2026"),
        area("fullText", "Full text"),
      ]),
    ],
  },
  {
    key: "careers",
    page: "careers",
    label: "Job openings",
    help: "Jobs listed on the Careers page.",
    view: "/careers",
    fields: [
      list("jobs", "Jobs", "job", "title", [
        text("title", "Job title"),
        text("department", "Department"),
        text("location", "Location"),
        text("type", "Type", "For example: Full-Time"),
        text("experience", "Experience", "For example: 3-6 Years"),
        area("summary", "Short description (optional)"),
      ]),
    ],
  },
  {
    key: "partners",
    page: "quality",
    label: "Quality badges (logo strip)",
    help: "The WHO / ISO / GMP badges. Use only certificates the company really holds.",
    view: "/quality",
    fields: [
      select("show", "Show this section on the website", ["yes", "no"]),
      list("items", "Badges", "badge", "name", [
        text("name", "Name"),
        text("short", "Short name"),
        text("subtitle", "Subtitle"),
        select("badgeType", "Badge style", ["who", "iso", "gmp", "cdsco"]),
        image("image", "Photo"),
      ]),
    ],
  },
];

export interface PageDef {
  slug: string;
  label: string;
  /** Public address, for the "View on website" button. */
  view: string;
  text: string;
}

/** The screens of the admin panel. Each lists its own sections. */
export const PAGES: PageDef[] = [
  { slug: "home", label: "Home", view: "/", text: "Banner, intro, news, therapies and the four photo cards." },
  { slug: "about", label: "About", view: "/about", text: "Who we are, vision, values and journey." },
  { slug: "products", label: "Products", view: "/products", text: "Headings on the products page. Products themselves are under Products." },
  { slug: "services", label: "Services", view: "/services", text: "What Merrix offers." },
  { slug: "rd", label: "R&D", view: "/rd", text: "Research and development." },
  { slug: "quality", label: "Quality", view: "/quality", text: "Quality systems and badges." },
  { slug: "responsibility", label: "Responsibility", view: "/responsibility", text: "Patients, people and planet." },
  { slug: "careers", label: "Careers", view: "/careers", text: "Job openings and hiring text." },
  { slug: "news", label: "News", view: "/news", text: "Press releases." },
  { slug: "contact", label: "Contact", view: "/contact", text: "Contact page text and reporting boxes." },
  { slug: "site", label: "Site settings", view: "/", text: "Company details and menu shown on every page." },
];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);

