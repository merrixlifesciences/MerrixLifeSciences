export const COMPANY = {
  name: "Merrix Life Sciences",
  shortName: "MERRIX",
  subtitle: "LIFE SCIENCES",
  phone: "08755264338",
  phoneHref: "tel:+918755264338",
  email: "info@merrixlifesciences.com",
  addressLine:
    "DPT 808B, F 79 & 80, DLF Prime Tower, Industrial Area, Okhla Phase-1, New Delhi - 110020",
  addressFormatted: [
    "DPT 808B, F 79 & 80,",
    "DLF Prime Tower, Industrial Area,",
    "Okhla Phase-1, New Delhi - 110020",
  ],
  tagline:
    "Advancing Health & Well-Being Through Innovative Life Science Solutions.",
  copyright: "© 2026 Merrix Life Sciences. All Rights Reserved.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "R&D", href: "/rd" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const HERO_TRUST_ITEMS = [
  {
    title: "Quality Assurance",
    subtitle: "Stringent batch-to-batch QA protocols",
    icon: "flask" as const,
  },
  {
    title: "Regulatory Compliance",
    subtitle: "WHO-GMP & ISO aligned",
    icon: "shield" as const,
  },
  {
    title: "Global Standards",
    subtitle: "Export-ready pharma specifications",
    icon: "layers" as const,
  },
  {
    title: "Expert Team",
    subtitle: "Experienced scientists & QA leads",
    icon: "users" as const,
  },
];

export const CORE_SERVICES = [
  {
    title: "Product Development",
    description:
      "Formulation design, stability profiling, and dossier preparation from concept to commercial scale.",
    icon: "flask" as const,
    href: "/services#product-development",
  },
  {
    title: "Regulatory Support",
    description:
      "End-to-end CTD/ACTD documentation, regulatory submissions and compliance advisory.",
    icon: "cog-shield" as const,
    href: "/services#regulatory-support",
  },
  {
    title: "Distribution & Market Access",
    description:
      "Temperature-controlled logistics and reliable institutional supply across domestic and export markets.",
    icon: "truck" as const,
    href: "/services#distribution",
  },
  {
    title: "Technical Consulting",
    description:
      "Technology transfer, process troubleshooting, and audit-readiness consulting for pharma teams.",
    icon: "consulting" as const,
    href: "/services#consulting",
  },
];

export const HERO_SLIDES = [
  {
    eyebrow: "Merrix Life Sciences",
    title: "Healthier Together.",
    text: "Quality medicines and healthcare products from New Delhi.",
    href: "/about",
  },
  {
    eyebrow: "Patient Care",
    title: "Care Comes First.",
    text: "Medicines made for everyday healthcare needs.",
    href: "/services",
  },
  {
    eyebrow: "Distribution",
    title: "Partner With Us.",
    text: "Distribution enquiries are welcome.",
    href: "/contact",
  },
];

// TODO: confirm with the client before going live. Only the areas linking to a
// category are backed by products; the ones linking to /contact have none yet.
export const THERAPIES = [
  { title: "Neurology", tagline: "Brain & Nerve Care", icon: "brain" as const, image: "/images/category-icons/neurology.png", href: "/contact" },
  { title: "Cardiology", tagline: "Precision & Flow", icon: "heart" as const, image: "/images/category-icons/cardiology.png", href: "/products?category=cardiology#catalog" },
  { title: "Gastroenterology", tagline: "Relief & Science", icon: "stomach" as const, image: "/images/category-icons/gastroenterology.png", href: "/products?category=gastroenterology#catalog" },
  { title: "Pain and Surgery", tagline: "Heal & Restore", icon: "bandage" as const, image: "/images/category-icons/pain-and-surgery.png", href: "/contact" },
  { title: "Ophthalmology", tagline: "Vision for Life", icon: "eye" as const, image: "/images/category-icons/ophthalmology.png", href: "/contact" },
  { title: "Respiratory", tagline: "Breathe Better", icon: "lungs" as const, image: "/images/category-icons/respiratory.png", href: "/contact" },
  { title: "Gynecology", tagline: "Women’s Wellness", icon: "female" as const, image: "/images/category-icons/gynaecology.png", href: "/products?category=gynaecology#catalog" },
  { title: "Urology", tagline: "Better Care", icon: "urinary" as const, image: "/images/category-icons/urology.png", href: "/contact" },
  { title: "Oncology", tagline: "Hope & Healing", icon: "cell" as const, image: "/images/category-icons/oncology.png", href: "/contact" },
  { title: "Dermatology", tagline: "Healthy Skin", icon: "skin" as const, image: "/images/category-icons/dermatology.png", href: "/contact" },
  { title: "Nephrology", tagline: "Kidney Care", icon: "kidneys" as const, image: "/images/category-icons/nephrology.png", href: "/contact" },
  { title: "Diabetology", tagline: "Management & Lifestyle", icon: "pills" as const, image: "/images/category-icons/diabetology.png", href: "/contact" },
  { title: "Critical Care", tagline: "Urgency & Efficacy", icon: "shield" as const, image: "/images/category-icons/critical-care.png", href: "/contact" },
  { title: "Nutraceuticals", tagline: "Wellness & Growth", icon: "pills" as const, image: "/images/category-icons/nutraceuticals.png", href: "/products?category=nutraceuticals#catalog" },
  { title: "Vaccines", tagline: "Protection & Trust", icon: "shield" as const, image: "/images/category-icons/vaccines.png", href: "/contact" },
  { title: "OTC & Wellness", tagline: "Consumer-friendly recall", icon: "pills" as const, image: "/images/category-icons/otc-wellness.png", href: "/contact" },
];

export const FIND_OUT_MORE = [
  {
    title: "Innovation",
    text: "Our formulation scientists work on stable, patient-friendly medicines, from early development to commercial scale-up.",
    image: "/images/home-innovation.jpg",
    imagePosition: "object-center",
    href: "/rd",
  },
  {
    title: "Quality",
    text: "Documented quality systems follow every batch from raw material to dispatch.",
    image: "/images/home-quality.jpg",
    imagePosition: "object-center",
    href: "/quality",
  },
  {
    title: "Careers",
    text: "Grow with our formulation, quality, regulatory and commercial teams in New Delhi.",
    image: "/images/home-careers.jpg",
    imagePosition: "object-center",
    href: "/careers",
  },
  {
    title: "Responsibility",
    text: "We aim to put patient safety first, look after our people and use resources with care.",
    image: "/images/home-responsibility.jpg",
    imagePosition: "object-center",
    href: "/responsibility",
  },
];

export const BUSINESS_LINKS = [
  { label: "Pharmaceuticals", href: "/products?category=pharmaceuticals#catalog" },
  { label: "Injectables", href: "/products?category=injectables#catalog" },
  { label: "Nutraceuticals", href: "/products?category=nutraceuticals#catalog" },
  { label: "Healthcare Products", href: "/products?category=healthcare#catalog" },
];

export const ADVANTAGE_POINTS = [
  "High Quality & Safety Standards",
  "Regulatory & Global Compliance",
  "Experienced & Dedicated Team",
  "Innovation-Driven Solutions",
];

export const GLOBAL_STATS = [
  {
    value: "5+",
    label: "Products",
    icon: "cube" as const,
  },
  {
    value: "New Delhi",
    label: "Headquarters",
    icon: "pin" as const,
  },
];

export interface InsightItem {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  image: string;
  date: string;
  fullText: string;
  /** Short key points shown in a box above the text. */
  points?: string[];
  quote?: string;
  quoteBy?: string;
  /** More photos under the text. */
  gallery?: { image: string; caption: string }[];
  /** Extra rows for the "At a glance" card. */
  facts?: { label: string; value: string }[];
  buttonLabel?: string;
  buttonHref?: string;
}

// TODO: placeholder news. Replace with real announcements (or remove) before launch.
// In fullText, leave a blank line (\n\n) between paragraphs.
export const LATEST_INSIGHTS: InsightItem[] = [
  {
    slug: "new-product-launch",
    tag: "Product Launch",
    title: "Merrix Life Sciences Launches New Range of Sterile Injectables and Nutraceuticals",
    summary: "Expanding our healthcare portfolio with innovative solutions.",
    image: "/images/news-launch.jpg",
    date: "November 2026",
    fullText:
      "Merrix Life Sciences has introduced a new line of stability-enhanced sterile formulations and targeted nutraceutical combinations developed at our New Delhi R&D hub to support hospital and specialty care partners.",
  },
  {
    slug: "rd-milestone",
    tag: "R&D",
    title: "Merrix Life Sciences Completes Stability Studies for New Injectable and Oral Formulations",
    summary: "Achieved a key milestone in formulation development.",
    image: "/images/news-stability.jpg",
    date: "October 2026",
    fullText:
      "Our formulation science teams successfully completed accelerated stability validation for multiple complex injectable and oral dosage platforms in alignment with ICH and WHO guidelines.",
  },
  {
    slug: "strategic-partnership",
    tag: "Partnership",
    title: "Merrix Life Sciences Expands Distribution Partnerships to Widen Access to Medicines",
    summary: "Collaborating to widen healthcare access across India.",
    image: "/images/news-partnership.jpg",
    date: "September 2026",
    fullText:
      "Merrix Life Sciences continues to strengthen its distribution alliances, bringing compliant pharmaceuticals to healthcare networks across India.",
  },
];

export const QUALITY_PARTNERS = [
  {
    name: "World Health Organization",
    short: "WHO",
    subtitle: "Quality Guidelines Aligned",
    badgeType: "who" as const,
    image: "/images/partner-who.jpg",
  },
  {
    name: "ISO",
    short: "ISO 9001:2015",
    subtitle: "Quality Management System",
    badgeType: "iso" as const,
    image: "/images/partner-iso-9001.jpg",
  },
  {
    name: "GMP CERTIFIED",
    short: "GMP",
    subtitle: "Good Manufacturing Practice",
    badgeType: "gmp" as const,
    image: "/images/partner-gmp.jpg",
  },
];

export interface ProductRecord {
  id: string;
  name: string;
  /** Category address, e.g. "injectables". */
  category: string;
  categoryLabel: string;
  /** Other category addresses this product is also listed under. */
  alsoIn?: string[];
  dosageForm: string;
  packSize: string;
  compliance: string;
  description: string;
  /** Main photo. Products added in the admin panel have their own. */
  image?: string;
  /** All its photos, the main one first. */
  images?: string[];
  /** Pack sizes or variants, shown on the product page. */
  sizes?: string[];
  /** Short key points, shown on the product page. */
  highlights?: string[];
  /** Extra rows for the Product Details table. */
  extraDetails?: { label: string; value: string }[];
}

/**
 * Is the product listed under this category? Its main category, any extra categories
 * set in the admin panel, and every injection also under Injectables.
 */
export function productInCategory(p: ProductRecord, categoryId: string): boolean {
  return (
    p.category === categoryId ||
    !!p.alsoIn?.includes(categoryId) ||
    (categoryId === "injectables" && /injection/i.test(p.dosageForm))
  );
}

export const PRODUCT_CATEGORIES: Array<{
  id: string;
  label: string;
  image: string;
  text: string;
}> = [
  {
    id: "pharmaceuticals",
    label: "Pharmaceuticals",
    image: "/images/category-pharmaceuticals.jpg",
    text: "Oral medicines such as film-coated tablets and sustained release capsules, including anti-infective and gastro-protective formulations.",
  },
  {
    id: "injectables",
    label: "Injectables",
    image: "/images/category-injectables.jpg",
    text: "Sterile injections and infusions for hospital and critical care, including lyophilised powder for injection and ready-to-use intravenous solutions.",
  },
  {
    id: "nutraceuticals",
    label: "Nutraceuticals",
    image: "/images/category-nutraceuticals.jpg",
    text: "Supplements that support everyday health, such as vitamin D3 and K2 softgels and enteric-coated omega-3 softgels.",
  },
  {
    id: "healthcare",
    label: "Healthcare Products",
    image: "/images/category-healthcare.jpg",
    text: "Everyday essentials for hospitals and clinics, such as sterile saline and wound care packs and rapid screening kits.",
  },
];

export const PRODUCT_CATALOG: ProductRecord[] = [
  {
    id: "mrx-ph-01",
    name: "MerriCef-500 Tablets",
    category: "pharmaceuticals",
    categoryLabel: "Pharmaceuticals",
    dosageForm: "Film-Coated Oral Tablets",
    packSize: "10 x 10 Alu-Alu Blister",
    compliance: "IP / BP / WHO-GMP",
    description:
      "Broad-spectrum anti-infective oral formulation manufactured under strict moisture-controlled packaging standards.",
  },
  {
    id: "mrx-ph-02",
    name: "MerriPan-DSR Capsules",
    category: "pharmaceuticals",
    categoryLabel: "Pharmaceuticals",
    dosageForm: "Sustained Release Capsules",
    packSize: "10 x 10 Strip Pack",
    compliance: "WHO-GMP",
    description:
      "Dual-release gastro-protective formulation engineered for predictable bioavailability and patient adherence.",
  },
  {
    id: "mrx-in-01",
    name: "MerriTaz 4.5g Sterile IV",
    category: "injectables",
    categoryLabel: "Injectables",
    dosageForm: "Lyophilized Powder for Injection",
    packSize: "Single Sterile Glass Vial + WFI",
    compliance: "WHO-GMP / Sterility Tested",
    description:
      "High-purity sterile injectable produced in ISO Class 5 aseptic filling zones with 100% particulate inspection.",
  },
  {
    id: "mrx-in-02",
    name: "MerriPar-IV Infusion 100ml",
    category: "injectables",
    categoryLabel: "Injectables",
    dosageForm: "Sterile Intravenous Solution",
    packSize: "100 ml Clear Glass Vial",
    compliance: "IP / USP Sterility Verified",
    description:
      "Ready-to-administer hospital critical-care parenteral solution with endotoxin and stability validation.",
  },
  {
    id: "mrx-nu-01",
    name: "MerriVit-D3 & K2 Softgels",
    category: "nutraceuticals",
    categoryLabel: "Nutraceuticals",
    dosageForm: "Soft Gelatin Capsules",
    packSize: "30 / 60 Count Bottle",
    compliance: "FSSAI / ISO 22000",
    description:
      "Bioavailable bone and immune support formula backed by standardized assay verification.",
  },
  {
    id: "mrx-nu-02",
    name: "MerriOmega Triple Strength",
    category: "nutraceuticals",
    categoryLabel: "Nutraceuticals",
    dosageForm: "Enteric-Coated Softgels",
    packSize: "60 Capsules HDPE Jar",
    compliance: "GMP / Heavy-Metal Screened",
    description:
      "Molecularly distilled cardiovascular & cognitive wellness supplement with zero fishy aftertaste.",
  },
  {
    id: "mrx-hc-01",
    name: "MerriCare Sterile Saline & Wound Care",
    category: "healthcare",
    categoryLabel: "Healthcare Products",
    dosageForm: "Sterile Topical & Irrigation Pack",
    packSize: "100 ml / 500 ml Sterile Pack",
    compliance: "ISO 13485",
    description:
      "Clinical-grade hospital hygiene and post-procedural care essentials built for everyday clinical reliability.",
  },
  {
    id: "mrx-hc-02",
    name: "MerriCheck Rapid Clinical Kits",
    category: "healthcare",
    categoryLabel: "Healthcare Products",
    dosageForm: "Point-of-Care Diagnostic Pack",
    packSize: "25 Tests / Box",
    compliance: "CE Marked",
    description:
      "High-sensitivity rapid screening kits designed for clinics, diagnostic centers, and hospital triage.",
  },
];

export const CAREERS_LIST = [
  {
    title: "Formulation & Development Scientist",
    department: "R&D — Oral & Parenteral",
    location: "Okhla Phase-1, New Delhi",
    type: "Full-Time",
    experience: "3–6 Years",
    summary:
      "Lead pre-formulation studies, excipient compatibility trials, and stability protocols for novel and generic dosage forms.",
  },
  {
    title: "Quality Assurance & Regulatory Affairs Associate",
    department: "QA & Regulatory Compliance",
    location: "Okhla Phase-1, New Delhi",
    type: "Full-Time",
    experience: "2–5 Years",
    summary: "",
  },
  {
    title: "Business Development Manager — Institutional & Export",
    department: "Commercial & Market Access",
    location: "New Delhi / Pan-India",
    type: "Full-Time",
    experience: "4–8 Years",
    summary:
      "Expand hospital institutional accounts and B2B pharma distribution partnerships across India.",
  },
];
