export const COMPANY = {
  name: "Merrix Life Sciences",
  shortName: "MERRIX",
  subtitle: "LIFE SCIENCES",
  phone: "8755264338",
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
    subtitle: "WHO-GMP, ISO & CDSCO aligned",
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
      "End-to-end CTD/ACTD documentation, CDSCO submissions, and international compliance advisory.",
    icon: "cog-shield" as const,
    href: "/services#regulatory-support",
  },
  {
    title: "Manufacturing & Sourcing",
    description:
      "WHO-GMP compliant manufacturing partnerships and qualified API & excipient sourcing.",
    icon: "factory" as const,
    href: "/services#manufacturing",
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
      "Method transfer, analytical troubleshooting, and audit-readiness consulting for life science teams.",
    icon: "consulting" as const,
    href: "/services#consulting",
  },
];

export interface OfferingItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  column: "left" | "center-bottom" | "right";
}

export const KEY_OFFERINGS: OfferingItem[] = [
  {
    id: "pharmaceuticals",
    title: "Pharmaceuticals",
    description: "High-quality, compliant formulations.",
    image: "/images/cat-pharmaceuticals.jpg",
    href: "/products?category=pharmaceuticals",
    column: "left",
  },
  {
    id: "injectables",
    title: "Injectables",
    description: "Sterile & high-precision injectable products.",
    image: "/images/cat-injectables.jpg",
    href: "/products?category=injectables",
    column: "left",
  },
  {
    id: "testing-services",
    title: "Testing Services",
    description: "Comprehensive & accurate lab testing.",
    image: "/images/cat-testing.jpg",
    href: "/services#testing-services",
    column: "left",
  },
  {
    id: "analytical-services",
    title: "Analytical Services",
    description: "Advanced analysis with global standards.",
    image: "/images/cat-analytical.jpg",
    href: "/services#analytical-services",
    column: "center-bottom",
  },
  {
    id: "nutraceuticals",
    title: "Nutraceuticals",
    description: "Science-backed health solutions.",
    image: "/images/cat-nutraceuticals.jpg",
    href: "/products?category=nutraceuticals",
    column: "right",
  },
  {
    id: "research-reagents",
    title: "Research Reagents",
    description: "Reliable reagents for R&D and testing.",
    image: "/images/cat-reagents.jpg",
    href: "/products?category=reagents",
    column: "right",
  },
  {
    id: "healthcare-products",
    title: "Healthcare Products",
    description: "Trusted products for better patient care.",
    image: "/images/cat-healthcare.jpg",
    href: "/products?category=healthcare",
    column: "right",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Ideation & R&D",
    icon: "lightbulb" as const,
  },
  {
    title: "Formulation Development",
    icon: "flask" as const,
  },
  {
    title: "Testing & Validation",
    icon: "clipboard-check" as const,
  },
  {
    title: "Manufacturing & Quality Control",
    icon: "gear" as const,
  },
  {
    title: "Supply & Distribution",
    icon: "box" as const,
  },
];

export const ADVANTAGE_POINTS = [
  "High Quality & Safety Standards",
  "Regulatory & Global Compliance",
  "Experienced & Dedicated Team",
  "Innovation-Driven Solutions",
];

export const GLOBAL_STATS = [
  {
    value: "60+",
    label: "Countries",
    icon: "globe" as const,
  },
  {
    value: "50+",
    label: "Business Partners",
    icon: "handshake" as const,
  },
  {
    value: "10+",
    label: "Product Categories",
    icon: "cube" as const,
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
}

export const LATEST_INSIGHTS: InsightItem[] = [
  {
    slug: "new-product-launch",
    tag: "Product Launch",
    title: "New Product Launch",
    summary: "Expanding our healthcare portfolio with innovative solutions.",
    image: "/images/insight-launch.jpg",
    date: "November 2026",
    fullText:
      "Merrix Life Sciences has introduced a new line of stability-enhanced sterile formulations and targeted nutraceutical combinations developed at our New Delhi R&D hub to support hospital and specialty care partners.",
  },
  {
    slug: "rd-milestone",
    tag: "R&D",
    title: "R&D Milestone",
    summary: "Achieved a key milestone in formulation development.",
    image: "/images/insight-rd.jpg",
    date: "October 2026",
    fullText:
      "Our analytical and formulation science teams successfully completed accelerated stability validation for multiple complex injectable and oral dosage platforms in alignment with ICH and WHO guidelines.",
  },
  {
    slug: "strategic-partnership",
    tag: "Partnership",
    title: "Strategic Partnership",
    summary: "Collaborating to enhance global healthcare access.",
    image: "/images/insight-partnership.jpg",
    date: "September 2026",
    fullText:
      "Merrix Life Sciences continues to strengthen regional and international distribution alliances, bringing compliant pharmaceuticals and quality testing capabilities to partner networks across 60+ countries.",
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
    image: "/images/partner-iso.jpg",
  },
  {
    name: "GMP CERTIFIED",
    short: "GMP",
    subtitle: "Good Manufacturing Practice",
    badgeType: "gmp" as const,
    image: "/images/partner-gmp.jpg",
  },
  {
    name: "GLP COMPLIANT",
    short: "GLP",
    subtitle: "Good Laboratory Practice",
    badgeType: "glp" as const,
    image: "/images/partner-glp.jpg",
  },
  {
    name: "CDSCO",
    short: "CDSCO",
    subtitle: "Central Drugs Standard Control",
    badgeType: "cdsco" as const,
    image: "/images/partner-cdsco.jpg",
  },
];

export interface ProductRecord {
  id: string;
  name: string;
  category:
    | "pharmaceuticals"
    | "injectables"
    | "nutraceuticals"
    | "reagents"
    | "healthcare";
  categoryLabel: string;
  dosageForm: string;
  packSize: string;
  compliance: string;
  description: string;
}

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
    compliance: "WHO-GMP / CDSCO",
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
    compliance: "WHO-GMP / GLP Tested",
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
    id: "mrx-rg-01",
    name: "MerriPure HPLC Acetonitrile",
    category: "reagents",
    categoryLabel: "Research Reagents",
    dosageForm: "Ultra-Pure Gradient Solvent",
    packSize: "2.5 L Amber Borosilicate Bottle",
    compliance: "GLP / ACS / HPLC Grade",
    description:
      "Low-UV-absorbance chromatographic mobile phase reagent certified for reproducible pharmaceutical QC.",
  },
  {
    id: "mrx-rg-02",
    name: "MerriBuffer Reference Standards",
    category: "reagents",
    categoryLabel: "Research Reagents",
    dosageForm: "Traceable Analytical Solutions",
    packSize: "500 ml / 1 L Sealed Flasks",
    compliance: "ISO/IEC 17025 Traceable",
    description:
      "Ready-to-use pH calibration and dissolution media buffers for analytical laboratories and R&D centers.",
  },
  {
    id: "mrx-hc-01",
    name: "MerriCare Sterile Saline & Wound Care",
    category: "healthcare",
    categoryLabel: "Healthcare Products",
    dosageForm: "Sterile Topical & Irrigation Pack",
    packSize: "100 ml / 500 ml Sterile Pack",
    compliance: "ISO 13485 / CDSCO",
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
    compliance: "CDSCO Approved / CE Marked",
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
    summary:
      "Manage CTD dossier reviews, CDSCO filings, supplier qualification audits, and WHO-GMP documentation.",
  },
  {
    title: "Analytical Method Validation Specialist (HPLC/GC)",
    department: "Analytical Testing Services",
    location: "Okhla Phase-1, New Delhi",
    type: "Full-Time",
    experience: "3–5 Years",
    summary:
      "Execute ICH Q2(R1) method development, validation, impurity profiling, and GLP laboratory compliance.",
  },
  {
    title: "Business Development Manager — Institutional & Export",
    department: "Commercial & Market Access",
    location: "New Delhi / Pan-India",
    type: "Full-Time",
    experience: "4–8 Years",
    summary:
      "Expand hospital institutional accounts and international B2B pharma distribution partnerships.",
  },
];
