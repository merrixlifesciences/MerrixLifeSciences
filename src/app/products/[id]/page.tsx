import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY, PRODUCT_CATALOG, ProductRecord } from "@/data/site";
import { PartnerBadges } from "@/components/PartnerBadges";
import {
  BoxIcon,
  ClipboardCheckIcon,
  FlaskIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

const CATEGORY_IMAGES: Record<ProductRecord["category"], string> = {
  pharmaceuticals: "/images/cat-pharmaceuticals.jpg",
  injectables: "/images/cat-injectables.jpg",
  nutraceuticals: "/images/cat-nutraceuticals.jpg",
  reagents: "/images/cat-reagents.jpg",
  healthcare: "/images/cat-healthcare.jpg",
};

const CATEGORY_TECH_SPECS: Record<
  ProductRecord["category"],
  {
    storage: string;
    shelfLife: string;
    application: string;
    testing: string;
  }
> = {
  pharmaceuticals: {
    storage: "Store below 25°C in a dry, moisture-protected environment",
    shelfLife: "24 – 36 Months (ICH Zone IVb validated)",
    application: "Hospitals, specialty clinics & institutional supply",
    testing: "Assay, dissolution, uniformity & microbial limit verified",
  },
  injectables: {
    storage: "Store below 25°C; protect from light; do not freeze",
    shelfLife: "24 Months (Sterile sealed glass container)",
    application: "ICU, critical-care hospitals & surgical units",
    testing: "100% visual inspection, sterility & LAL endotoxin tested",
  },
  nutraceuticals: {
    storage: "Store in a cool, dark place below 25°C",
    shelfLife: "24 Months in tamper-evident HDPE / blister packs",
    application: "Preventive care, clinical nutrition & wellness",
    testing: "Potency assay, heavy-metal & microbial safety screened",
  },
  reagents: {
    storage: "Keep tightly sealed at 15°C – 25°C away from ignition",
    shelfLife: "36 Months unopened with lot-specific CoA",
    application: "HPLC / GC laboratories, QC testing & R&D centers",
    testing: "UV absorbance, residue on evaporation & Karl Fischer water",
  },
  healthcare: {
    storage: "Store in clean, dry conditions between 15°C – 30°C",
    shelfLife: "24 – 36 Months (Sterile / individually sealed)",
    application: "Hospital hygiene, diagnostics & point-of-care triage",
    testing: "ISO 13485 lot verification, sterility & sensitivity QA",
  },
};

const QUALITY_DOCS = [
  {
    step: "01",
    title: "Batch Certificate of Analysis",
    description:
      "Lot-specific CoA issued by GLP-aligned QC laboratories before dispatch.",
    icon: "clipboard" as const,
  },
  {
    step: "02",
    title: "ICH Stability Documentation",
    description:
      "Real-time and accelerated Zone IVb stability summaries for shelf-life assurance.",
    icon: "flask" as const,
  },
  {
    step: "03",
    title: "Regulatory Dossier Support",
    description:
      "CTD / ACTD technical files and WHO-GMP manufacturing credentials on request.",
    icon: "shield" as const,
  },
  {
    step: "04",
    title: "Export & Institutional Packing",
    description:
      "Tamper-evident secondary cartons with temperature-controlled logistics.",
    icon: "box" as const,
  },
];

function DocIcon({
  name,
}: {
  name: "clipboard" | "flask" | "shield" | "box";
}) {
  switch (name) {
    case "clipboard":
      return <ClipboardCheckIcon className="h-5 w-5" />;
    case "flask":
      return <FlaskIcon className="h-5 w-5" />;
    case "shield":
      return <ShieldCheckIcon className="h-5 w-5" />;
    case "box":
      return <BoxIcon className="h-5 w-5" />;
  }
}

export function generateStaticParams() {
  return PRODUCT_CATALOG.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_CATALOG.find((item) => item.id === id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: `${product.name} (${product.dosageForm}, ${product.packSize}) — ${product.description}`,
  };
}

function ProductDetailSkeleton() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 animate-pulse">
          <div className="lg:col-span-5 h-80 rounded-3xl bg-slate-100" />
          <div className="lg:col-span-7 space-y-4">
            <div className="h-6 w-36 rounded-full bg-slate-100" />
            <div className="h-10 w-3/4 rounded-xl bg-slate-100" />
            <div className="h-20 w-full rounded-xl bg-slate-100" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-20 rounded-2xl bg-slate-100" />
              <div className="h-20 rounded-2xl bg-slate-100" />
              <div className="h-20 rounded-2xl bg-slate-100" />
              <div className="h-20 rounded-2xl bg-slate-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCT_CATALOG.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const tech = CATEGORY_TECH_SPECS[product.category];
  const heroImage = CATEGORY_IMAGES[product.category];

  const relatedProducts = [
    ...PRODUCT_CATALOG.filter(
      (p) => p.category === product.category && p.id !== product.id
    ),
    ...PRODUCT_CATALOG.filter(
      (p) => p.category !== product.category && p.id !== product.id
    ),
  ].slice(0, 4);

  const whatsappUrl = `https://wa.me/91${COMPANY.phone}?text=${encodeURIComponent(
    `Hello Merrix Life Sciences, I would like specifications, COA, and pricing for ${product.name} (${product.id.toUpperCase()}).`
  )}`;

  return (
    <>
      {/* Breadcrumb Bar */}
      <section className="border-b border-teal-900/10 bg-[#effafa] py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#486581]"
          >
            <Link href="/" className="hover:text-[#0d9b8c] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/products"
              className="hover:text-[#0d9b8c] transition-colors"
            >
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-[#0d9b8c] transition-colors"
            >
              {product.categoryLabel}
            </Link>
            <span>/</span>
            <span className="text-[#0d9b8c]">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Image Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-teal-900/10 bg-white p-3.5 merrix-card-shadow">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={heroImage}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#0f2942]/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                    {product.id.toUpperCase()}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#073a3e] to-[#0a5c56] px-5 py-4 text-white">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-teal-300">
                      Compliance Alignment
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-white">
                      {product.compliance}
                    </div>
                  </div>
                  <span className="rounded-full bg-[#0d9b8c] px-3 py-1 text-xs font-bold text-white">
                    Batch Tested
                  </span>
                </div>
              </div>
            </div>

            {/* Right Specifications & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/products?category=${product.category}`}
                    className="rounded-full bg-[#e6f7f5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b8074] hover:bg-[#0d9b8c] hover:text-white transition-colors"
                  >
                    {product.categoryLabel}
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0d9b8c]">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
                      <svg
                        className="h-2.5 w-2.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    </span>
                    <span>Quality Verified</span>
                  </span>
                </div>

                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-[#486581]">
                  {product.description}
                </p>
              </div>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="merrix-card-shadow rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                    Dosage / Grade
                  </span>
                  <div className="mt-1 text-sm font-bold text-[#0f2942]">
                    {product.dosageForm}
                  </div>
                </div>

                <div className="rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                    Standard Pack Size
                  </span>
                  <div className="mt-1 text-sm font-bold text-[#0f2942]">
                    {product.packSize}
                  </div>
                </div>

                <div className="rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                    Shelf Life
                  </span>
                  <div className="mt-1 text-sm font-bold text-[#0f2942]">
                    {tech.shelfLife}
                  </div>
                </div>

                <div className="rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                    Storage Conditions
                  </span>
                  <div className="mt-1 text-sm font-bold text-[#0f2942]">
                    {tech.storage}
                  </div>
                </div>

                <div className="col-span-2 rounded-2xl border border-teal-900/10 bg-white p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                        Primary Clinical / Lab Application
                      </span>
                      <div className="mt-1 text-sm font-semibold text-[#0f2942]">
                        {tech.application}
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                        QC &amp; Analytical Testing
                      </span>
                      <div className="mt-1 text-sm font-semibold text-[#0f2942]">
                        {tech.testing}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="merrix-3d-btn inline-flex items-center justify-center rounded-full bg-[#0d9b8c] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0a8275]"
                >
                  Request Quote &amp; COA
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="merrix-3d-btn inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5d]"
                >
                  WhatsApp Inquiry
                </a>
                <Link
                  href="/products"
                  className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0f2942] hover:border-[#0d9b8c] hover:text-[#0d9b8c]"
                >
                  All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-white py-12 lg:py-16 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>Explore More</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f2942] sm:text-3xl">
                Related Formulations &amp; Solutions
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#0d9b8c] hover:underline"
            >
              View Full Catalog
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-teal-900/10 bg-white merrix-card-shadow transition-all hover:-translate-y-0.5 hover:border-[#0d9b8c]/45"
              >
                <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={CATEGORY_IMAGES[item.category]}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 48vw, 25vw"
                    className="object-cover scale-[1.06] transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0f2942]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {item.id}
                  </span>
                </div>
                <div className="p-3.5 sm:p-4">
                  <span className="inline-block rounded-full bg-[#e6f7f5] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b8074]">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-2 text-sm sm:text-base font-extrabold leading-snug text-[#0f2942] group-hover:text-[#0d9b8c] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#486581] line-clamp-1">
                    {item.dosageForm}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>

      {/* Quality & Documentation (Shared App Shell) */}
      <section className="bg-[#f3fbfb] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Quality &amp; Documentation</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f2942] sm:text-3xl">
              Included Regulatory &amp; Supply Assurance
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {QUALITY_DOCS.map((doc) => (
              <div
                key={doc.step}
                className="rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-4 sm:p-5 merrix-card-shadow"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c]">
                    <DocIcon name={doc.icon} />
                  </span>
                  <span className="rounded-full bg-[#f3fbfb] px-2.5 py-0.5 text-xs font-extrabold text-[#0d9b8c]">
                    {doc.step}
                  </span>
                </div>
                <h3 className="mt-3 text-sm sm:text-base font-extrabold text-[#0f2942]">
                  {doc.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#486581]">
                  {doc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
