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
  /** Not an input: a title that groups the fields below it. Nothing is saved for it. */
  | { type: "heading"; name: string; label: string; hint?: string }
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
export const heading = (label: string, hint?: string): Field => ({
  type: "heading",
  name: `_${label.toLowerCase().replace(/\W+/g, "-")}`,
  label,
  hint,
});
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
  "diabetes",
  "critical",
  "nutra",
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
    help: "Top menu and its drop-downs. Every product category is listed in the drop-down by itself.",
    view: "/",
    fields: [
      list("links", "Main menu", "link", "label", [text("label", "Label"), link("href", "Opens")]),
      list("about", "About Us drop-down", "link", "label", [text("label", "Label"), link("href", "Opens")]),
      list("business", "Products drop-down", "link", "label", [text("label", "Label"), link("href", "Opens")]),
      text("ctaLabel", "Button at the right of the top menu", "Leave empty for no button."),
      link("ctaHref", "Button opens"),
    ],
  },
  {
    key: "hero",
    page: "home",
    label: "Banner: all slides, cards and figures",
    help: "The whole home banner: the first slide, the slides after it, the three links under their buttons, and the figures under the first photo.",
    view: "/",
    fields: [
      heading("First slide", "The headline, the building photo and the figures under it."),
      text("line1", "Headline line 1"),
      text("line2", "Headline line 2"),
      text("line3", "Headline line 3"),
      text("gold1", "Orange line 1"),
      text("gold2", "Orange line 2"),
      image("image", "Photo", "Exact ratio 5:4, best size 1500 x 1200 px."),
      text("imageAlt", "Photo description (for screen readers)"),
      list("stats", "Figures under the banner", "figure", "label", [
        text("value", "Value"),
        text("label", "Label"),
        select("icon", "Icon", ["cube", "pin"]),
      ]),
      heading("Slides after the first", "Add, reorder or remove the other banner slides."),
      list("slides", "Slides", "slide", "title", [
        text("eyebrow", "Small heading"),
        text("title", "Title"),
        area("text", "Text"),
        text("button", "Button label"),
        link("href", "Button opens"),
        text("button2", "Second button label", "Leave empty for one button."),
        link("href2", "Second button opens"),
        image("image", "Picture on the right", "Best ratio 6:5, for example 1200 x 1000 (up to 4 MB). Keep the face or product in the middle, slightly right: the left side is cut at a slant and the edges may be trimmed. If left empty, the vials photo is shown."),
      ]),
      heading("Links under the buttons"),
      list("cards", "Three links under the buttons", "card", "title", [
        text("title", "Title"),
        text("text", "Short line"),
        link("href", "Card opens"),
        select("icon", "Icon", ["flask", "box", "handshake", "shield", "bulb", "users", "truck", "heart", "pills", "phone", "mail", "pin"]),
      ]),
    ],
  },
  {
    key: "coreServices",
    page: "services",
    label: "Services in the menu",
    help: "Service names in the Services drop-down menu and in site search. The description is used only for site search and is not shown on the Services page. The text and bullet points on the Services page are edited in \"Services list\".",
    view: "/services",
    fields: [
      list("items", "Services", "service", "title", [
        text("title", "Title"),
        area("description", "Description (only for SEO and site search)"),
        link("href", "Opens"),
      ]),
    ],
  },
  {
    key: "therapies",
    page: "home",
    label: "Therapy areas",
    help: "The heading and the therapy tiles with icons.",
    view: "/",
    fields: [
      text("heading", "Heading above the tiles"),
      list("items", "Therapy areas", "therapy area", "title", [
        text("title", "Name"),
        text("tagline", "Line under the name"),
        image(
          "image",
          "Icon picture",
          "Exact ratio 1:1 (square), best size 240 x 240 px, PNG or JPG. Keep a plain white background and leave a little space around the icon. If left empty, the built-in icon below is shown."
        ),
        select("icon", "Built-in icon (used when there is no picture)", THERAPY_ICON_OPTIONS),
        link("href", "Opens"),
      ]),
    ],
  },
  {
    key: "findOutMore",
    page: "home",
    label: "Find out more (4 cards)",
    help: "The heading, the four photo cards and their button label near the bottom of the home page.",
    view: "/",
    fields: [
      text("heading", "Heading above the cards"),
      text("readMore", "Card button label"),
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
    help: "News on the home page and each news page. Anything you leave empty is simply not shown.",
    view: "/",
    fields: [
      list("items", "News posts", "post", "title", [
        text("slug", "Web address word", "Lowercase letters, numbers and dashes, for example new-launch. Do not change it after publishing."),
        text("tag", "Tag"),
        text("title", "Title"),
        area("summary", "Short summary"),
        image("image", "Photo"),
        text("date", "Date shown", "For example: November 2026"),
        area("fullText", "Full text", "Leave a blank line between paragraphs."),
        strings("points", "Key highlights", "Short points shown in a box above the text."),
        area("quote", "Quote", "Only words somebody really said."),
        text("quoteBy", "Who said it", "For example: name and designation"),
        list("gallery", "More photos", "photo", "caption", [image("image", "Photo"), text("caption", "Line under the photo")]),
        list("facts", "At a glance rows", "row", "label", [text("label", "Label"), text("value", "Value")]),
        text("buttonLabel", "Button under the text", "Leave empty for no button."),
        link("buttonHref", "Button opens"),
      ]),
      text("moreTitle", "Heading above the other news"),
      text("contactTitle", "Side box heading"),
      area("contactText", "Side box text"),
      text("contactButton", "Side box button"),
      link("contactHref", "Side box button opens"),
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
      text("heading", "Heading above the logos", "Leave empty for no heading."),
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
  { slug: "news", label: "News", view: "/", text: "Press releases." },
  { slug: "contact", label: "Contact", view: "/contact", text: "Contact page text and reporting boxes." },
  { slug: "site", label: "Site settings", view: "/", text: "Company details, menu, footer and Google titles." },
  { slug: "legal", label: "Privacy & Disclaimer", view: "/privacy-policy", text: "The two legal pages." },
];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);

