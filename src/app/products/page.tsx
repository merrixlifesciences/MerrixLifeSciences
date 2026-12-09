import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { ProductsClient } from "@/components/ProductsClient";
import { PartnerBadges } from "@/components/PartnerBadges";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Merrix Life Sciences pharmaceutical formulations, sterile injectables, nutraceuticals, research reagents, and healthcare products.",
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Portfolio"
        title="Trusted Formulations & Life Science Products"
        description="Explore our WHO-GMP, ISO, and CDSCO-aligned catalog spanning pharmaceuticals, sterile injectables, nutraceuticals, research reagents, and hospital care essentials."
        breadcrumb="Products"
        backgroundImage="/images/cat-pharmaceuticals.jpg"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-sm text-[#486581]">
            Loading product portfolio...
          </div>
        }
      >
        <ProductsClient />
      </Suspense>

      {/* Bulk / Custom Formulation CTA */}
      <section className="bg-gradient-to-r from-[#073a3e] via-[#0a6b63] to-[#0d9b8c] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
                <span className="h-0.5 w-6 bg-teal-200" />
                <span>Institutional &amp; Export Supply</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Need Bulk Supply, Dossiers, or Custom Formulations?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Request Certificates of Analysis (COA), regulatory documentation,
                or tailored contract manufacturing proposals from our New Delhi
                team.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-bold text-[#073a3e] hover:bg-[#e6f7f5]"
              >
                Request Custom Quote
              </Link>
              <Link
                href="/rd"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Explore R&amp;D
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
