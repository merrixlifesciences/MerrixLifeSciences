import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROCESS_STEPS } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { PartnerBadges } from "@/components/PartnerBadges";
import {
  BoxIcon,
  ClipboardCheckIcon,
  DnaIcon,
  FlaskIcon,
  GearIcon,
  LightbulbIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "R&D",
  description:
    "Research & Development at Merrix Life Sciences: formulation innovation, analytical validation, stability studies, and global regulatory readiness.",
};

const RESEARCH_PLATFORMS = [
  {
    title: "Oral Solids & Modified Release",
    tag: "Solid Dosage",
    icon: "dna" as const,
    text: "Matrix tablets, dual-release capsules, and moisture-barrier film coatings engineered for predictable dissolution and shelf stability.",
  },
  {
    title: "Sterile & Lyophilized Injectables",
    tag: "Parenterals",
    icon: "flask" as const,
    text: "Aseptic formulation profiling, lyophilization cycle optimization, and container-closure integrity verification for critical-care therapies.",
  },
  {
    title: "Analytical Method Validation",
    tag: "ICH Q2(R1)",
    icon: "clipboard" as const,
    text: "Stability-indicating HPLC, GC, and UV-Vis methods validated for specificity, linearity, precision, and forced-degradation profiling.",
  },
  {
    title: "Stability & Regulatory Readiness",
    tag: "ICH Zone IVb",
    icon: "shield" as const,
    text: "Real-time and accelerated climatic chambers paired with CTD Module 3 quality documentation for domestic and export filings.",
  },
];

function PlatformIcon({
  name,
}: {
  name: "dna" | "flask" | "clipboard" | "shield";
}) {
  switch (name) {
    case "dna":
      return <DnaIcon className="h-6 w-6" />;
    case "flask":
      return <FlaskIcon className="h-6 w-6" />;
    case "clipboard":
      return <ClipboardCheckIcon className="h-6 w-6" />;
    case "shield":
      return <ShieldCheckIcon className="h-6 w-6" />;
  }
}

function StepIcon({
  name,
}: {
  name: "lightbulb" | "flask" | "clipboard-check" | "gear" | "box";
}) {
  switch (name) {
    case "lightbulb":
      return <LightbulbIcon className="h-7 w-7" />;
    case "flask":
      return <FlaskIcon className="h-7 w-7" />;
    case "clipboard-check":
      return <ClipboardCheckIcon className="h-7 w-7" />;
    case "gear":
      return <GearIcon className="h-7 w-7" />;
    case "box":
      return <BoxIcon className="h-7 w-7" />;
  }
}

export default function RdPage() {
  return (
    <>
      <PageBanner
        eyebrow="Research & Development"
        title="Science-Driven Formulation & Analytical Innovation"
        description="Our R&D division integrates formulation scientists, analytical chemists, and regulatory specialists to turn complex healthcare challenges into stable, compliant therapies."
        breadcrumb="R&D"
        backgroundImage="/images/insight-rd.jpg"
      />

      {/* 1. CORE R&D CAPABILITIES */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-teal-900/10 bg-white p-3.5 merrix-card-shadow">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/cat-reagents.jpg"
                    alt="Merrix Life Sciences R&D Laboratory"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#0f2942] shadow-sm backdrop-blur-xs">
                    <span className="h-2 w-2 rounded-full bg-[#0d9b8c]" />
                    <span>Quality by Design (QbD)</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#073a3e] to-[#0a5c56] px-5 py-4 text-white">
                  <div>
                    <div className="text-[12px] font-bold uppercase tracking-widest text-teal-300">
                      Analytical &amp; Formulation Suite
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-white">
                      ICH Zone IVb Stability Chambers • HPLC / UV-Vis Labs
                    </div>
                  </div>
                  <span className="rounded-full bg-[#0d9b8c] px-3.5 py-1 text-xs font-bold text-white">
                    GLP Aligned
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>Core R&amp;D Capabilities</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                Precision From Molecule Profiling to Commercial Stability
              </h2>
              <p className="text-[17px] leading-relaxed text-[#486581]">
                Whether developing sustained-release oral solids, lyophilized
                injectables, or high-bioavailability nutraceuticals, our R&amp;D
                teams build Quality by Design (QbD) principles into every stage.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  "Pre-formulation characterization & API-excipient compatibility",
                  "ICH Zone IVb real-time & accelerated stability chambers",
                  "Forced degradation & impurity profiling via HPLC / UV-Vis",
                  "Scale-up validation & seamless CMO technology transfer",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-teal-900/10 bg-[#f3fbfb] px-4 py-3 text-sm font-semibold text-[#0f2942]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
                      <svg
                        className="h-3 w-3"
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
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RESEARCH PLATFORMS */}
      <section className="bg-[#f3fbfb] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Research Platforms</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              Specialized Formulation &amp; Analytical Expertise
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {RESEARCH_PLATFORMS.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-4 sm:p-6 merrix-card-shadow transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="merrix-3d-icon flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                    <PlatformIcon name={item.icon} />
                  </span>
                  <span className="rounded-full bg-[#f3fbfb] px-2.5 sm:px-3 py-1 text-[10.5px] sm:text-[12px] font-bold uppercase tracking-wider text-[#0b8074]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-3 sm:mt-4 text-sm sm:text-lg font-extrabold leading-snug text-[#0f2942]">
                  {item.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-xs leading-relaxed text-[#486581]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 5-STAGE LIFECYCLE GOVERNANCE */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Development Workflow</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              5-Stage Lifecycle Governance
            </h2>
          </div>

          <div className="mt-10 lg:mt-14 lg:rounded-2xl lg:border lg:border-teal-900/10 lg:bg-[#f3fbfb]/65 lg:px-4 lg:pb-6 lg:pt-3 lg:merrix-card-shadow">
            <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-5 lg:gap-0">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className={`relative flex flex-col items-center rounded-2xl border border-teal-900/10 bg-[#f3fbfb]/65 px-3 py-5 text-center merrix-card-shadow lg:rounded-none lg:border-0 lg:bg-transparent lg:py-0 lg:shadow-none ${
                    index === PROCESS_STEPS.length - 1
                      ? "col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute left-0 top-1/2 mt-2 -translate-y-1/2 h-10 w-px bg-teal-900/15"
                    />
                  )}
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-teal-900/10 bg-white text-[#0d9b8c] shadow-[0_10px_22px_-6px_rgba(13,155,140,0.28),inset_0_2px_0_#ffffff] lg:-mt-11 lg:h-16 lg:w-16">
                    <StepIcon name={step.icon} />
                  </div>
                  <span className="mt-3 text-[12px] font-bold uppercase tracking-widest text-[#0d9b8c]">
                    Stage 0{index + 1}
                  </span>
                  <h3 className="mt-1 max-w-[170px] text-[15.5px] font-bold leading-snug text-[#0f2942]">
                    {step.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. R&D COLLABORATION CTA BANNER */}
      <section className="bg-gradient-to-r from-[#073a3e] via-[#0a6b63] to-[#0d9b8c] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
                <span className="h-0.5 w-6 bg-teal-200" />
                <span>R&amp;D Partnerships</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Accelerate Your Next Formulation With Merrix R&amp;D
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Partner with our formulation scientists and analytical teams for
                method development, stability studies, or commercial scale-up.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-bold text-[#073a3e] hover:bg-[#e6f7f5]"
              >
                Discuss an R&amp;D Project
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                View Formulated Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
