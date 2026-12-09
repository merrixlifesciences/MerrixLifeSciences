import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CORE_SERVICES } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { PartnerBadges } from "@/components/PartnerBadges";
import {
  CogShieldIcon,
  FactoryIcon,
  FlaskIcon,
  TruckIcon,
  UsersIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end life science services from Merrix Life Sciences: Product Development, Regulatory Support, Manufacturing & Sourcing, Analytical Testing, and Market Access.",
};

const SERVICE_DETAILS = [
  {
    id: "product-development",
    step: "01",
    title: "Product Development",
    badge: "Formulation Science",
    icon: "flask" as const,
    summary:
      "Pre-formulation screening, excipient compatibility, pilot scale-up, and ICH stability studies for oral solids, liquids, and sterile injectables.",
    deliverables: [
      "Dosage form design & optimization",
      "Real-time & accelerated stability protocols",
      "Technology transfer & commercial batch validation",
    ],
  },
  {
    id: "regulatory-support",
    step: "02",
    title: "Regulatory Support",
    badge: "Compliance & Filings",
    icon: "cog-shield" as const,
    summary:
      "Structured regulatory dossier preparation and lifecycle compliance management for CDSCO and international health authorities.",
    deliverables: [
      "CTD / ACTD dossier compilation & review",
      "CDSCO & state licensing documentation",
      "Post-approval variations & pharmacovigilance support",
    ],
  },
  {
    id: "manufacturing",
    step: "03",
    title: "Manufacturing & Sourcing",
    badge: "WHO-GMP Network",
    icon: "factory" as const,
    summary:
      "Qualified API, excipient, and contract manufacturing coordination across audited WHO-GMP and ISO-certified facilities.",
    deliverables: [
      "Vendor qualification & quality technical agreements",
      "Batch record auditing & in-process quality checks",
      "Consistent raw material & packaging traceability",
    ],
  },
  {
    id: "distribution",
    step: "04",
    title: "Distribution & Market Access",
    badge: "Supply Chain",
    icon: "truck" as const,
    summary:
      "Reliable institutional, hospital, and export supply networks supported by GDP-aligned storage and cold-chain handling.",
    deliverables: [
      "Temperature-monitored logistics & dispatch",
      "Domestic institutional & tender fulfillment",
      "Export documentation & customs compliance",
    ],
  },
  {
    id: "consulting",
    step: "05",
    title: "Technical Consulting",
    badge: "Audit & QA Advisory",
    icon: "consulting" as const,
    summary:
      "Practical quality systems consulting, CAPA engineering, and GMP/GLP readiness assessments for pharmaceutical organizations.",
    deliverables: [
      "Mock regulatory inspections & gap remediation",
      "QMS SOP authoring & staff qualification",
      "OOS/OOT investigation & root-cause consulting",
    ],
  },
];

const ENGAGEMENT_MODEL = [
  {
    step: "01",
    title: "Scope & Technical Brief",
    text: "Define target pharmacopeial standards, dosage parameters, or testing matrices under strict NDA.",
  },
  {
    step: "02",
    title: "Protocol & Feasibility",
    text: "Dedicated QA and R&D specialists prepare validated analytical plans, timelines, and costings.",
  },
  {
    step: "03",
    title: "Execution & In-Process QA",
    text: "GLP-compliant execution with real-time documentation and stage-gate review checkpoints.",
  },
  {
    step: "04",
    title: "CoA, Dossier & Delivery",
    text: "Audit-ready Certificate of Analysis, CTD documentation, and reliable global dispatch.",
  },
];

function RenderIcon({
  name,
}: {
  name: "flask" | "cog-shield" | "factory" | "truck" | "consulting";
}) {
  switch (name) {
    case "flask":
      return <FlaskIcon className="h-7 w-7" />;
    case "cog-shield":
      return <CogShieldIcon className="h-7 w-7" />;
    case "factory":
      return <FactoryIcon className="h-7 w-7" />;
    case "truck":
      return <TruckIcon className="h-7 w-7" />;
    case "consulting":
      return <UsersIcon className="h-7 w-7" />;
  }
}

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Services"
        title="End-to-End Life Science Solutions"
        description="Integrated formulation development, regulatory affairs, contract testing, and compliant market access tailored for healthcare organizations."
        breadcrumb="Services"
        backgroundImage="/images/cat-analytical.jpg"
      />

      {/* Quick Service Anchor Bar */}
      <section className="border-b border-teal-900/10 bg-[#f3fbfb] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d9b8c]">
              {CORE_SERVICES.length} Core Verticals &amp; Labs:
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                ...SERVICE_DETAILS.map((s) => ({
                  href: `#${s.id}`,
                  label: s.title,
                })),
                { href: "#testing-services", label: "Testing Services" },
                { href: "#analytical-services", label: "Analytical Services" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="merrix-3d-btn-light rounded-full border border-teal-900/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f2942] hover:border-[#0d9b8c] hover:bg-[#0d9b8c] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Service Verticals */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Service Verticals</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              Comprehensive Capabilities Across Every Stage
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-1 lg:gap-6">
            {SERVICE_DETAILS.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`group scroll-mt-24 flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-3.5 sm:p-6 lg:border-t lg:border-l-4 lg:border-l-[#0d9b8c] lg:p-8 merrix-card-shadow transition-all hover:border-[#0d9b8c]/45 ${
                  index === SERVICE_DETAILS.length - 1
                    ? "col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:items-center lg:gap-6">
                  <div className="lg:col-span-7 space-y-2 sm:space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="merrix-3d-icon flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                        <RenderIcon name={service.icon} />
                      </span>
                      <span className="rounded-full bg-[#0f2942] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[12px] font-bold uppercase tracking-widest text-white">
                        {service.step}
                      </span>
                      <span className="hidden sm:inline-block rounded-full bg-[#e6f7f5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0b8074]">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-xl lg:text-2xl font-extrabold leading-snug text-[#0f2942]">
                      {service.title}
                    </h3>
                    <p className="text-[12px] sm:text-sm lg:text-[16.5px] leading-snug sm:leading-relaxed text-[#486581]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="hidden sm:block lg:col-span-5 rounded-xl sm:rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-3 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                        Deliverables
                      </h4>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="text-[11px] sm:text-xs font-bold text-[#0f2942] underline decoration-[#0d9b8c]/40 underline-offset-4 hover:text-[#0d9b8c]"
                      >
                        Inquire
                      </Link>
                    </div>
                    <ul className="mt-2 sm:mt-3.5 space-y-1.5 sm:space-y-2.5">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-1.5 sm:gap-2.5 text-[11px] sm:text-sm font-medium leading-snug text-[#243b53]"
                        >
                          <span className="mt-0.5 flex h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
                            <svg
                              className="h-2 w-2 sm:h-2.5 sm:w-2.5"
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
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Testing & Analytical Highlight */}
      <section className="bg-[#f3fbfb] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Accredited Testing Capabilities</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              Laboratory Testing &amp; Analytical Excellence
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 md:gap-8">
            <div
              id="testing-services"
              className="group scroll-mt-24 overflow-hidden rounded-2xl sm:rounded-3xl border border-teal-900/10 bg-white merrix-card-shadow transition-all hover:-translate-y-1"
            >
              <div className="relative h-28 sm:h-48 md:h-60 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/cat-testing.jpg"
                  alt="Testing Services Laboratory"
                  fill
                  sizes="(max-width: 768px) 48vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 sm:left-5 sm:top-5 rounded-full bg-[#0d9b8c] px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[9.5px] sm:text-xs font-bold uppercase tracking-wider text-white shadow-xs">
                  GLP-Aligned Lab
                </span>
              </div>
              <div className="p-3.5 sm:p-6 md:p-7">
                <h3 className="text-sm sm:text-xl md:text-2xl font-extrabold text-[#0f2942]">
                  Testing Services
                </h3>
                <p className="mt-1.5 sm:mt-2.5 line-clamp-3 sm:line-clamp-none text-[11.5px] sm:text-sm leading-snug sm:leading-relaxed text-[#486581]">
                  Comprehensive raw material, finished product, sterility,
                  bioburden, and dissolution testing delivered with fast
                  turnaround and full Certificate of Analysis (CoA) reporting.
                </p>
                <div className="mt-3 sm:mt-4 hidden sm:flex flex-wrap gap-2">
                  {[
                    "Sterility & Bioburden",
                    "Dissolution Profiling",
                    "Endotoxin & Water QC",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f3fbfb] px-3 py-1 text-xs font-semibold text-[#0f2942]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              id="analytical-services"
              className="group scroll-mt-24 overflow-hidden rounded-2xl sm:rounded-3xl border border-teal-900/10 bg-white merrix-card-shadow transition-all hover:-translate-y-1"
            >
              <div className="relative h-28 sm:h-48 md:h-60 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/cat-analytical.jpg"
                  alt="Analytical Services"
                  fill
                  sizes="(max-width: 768px) 48vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 sm:left-5 sm:top-5 rounded-full bg-[#0d9b8c] px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[9.5px] sm:text-xs font-bold uppercase tracking-wider text-white shadow-xs">
                  Chromatography &amp; Assay
                </span>
              </div>
              <div className="p-3.5 sm:p-6 md:p-7">
                <h3 className="text-sm sm:text-xl md:text-2xl font-extrabold text-[#0f2942]">
                  Analytical Services
                </h3>
                <p className="mt-1.5 sm:mt-2.5 line-clamp-3 sm:line-clamp-none text-[11.5px] sm:text-sm leading-snug sm:leading-relaxed text-[#486581]">
                  ICH Q2(R1) analytical method development, validation,
                  related-substance impurity profiling, and stability-indicating
                  HPLC/GC assays under global pharmacopeial standards.
                </p>
                <div className="mt-3 sm:mt-4 hidden sm:flex flex-wrap gap-2">
                  {[
                    "ICH Q2(R1) Validation",
                    "HPLC / GC Assay",
                    "Impurity Profiling",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f3fbfb] px-3 py-1 text-xs font-semibold text-[#0f2942]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Engage */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Service Delivery Workflow</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942]">
              How We Partner With Your Team
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {ENGAGEMENT_MODEL.map((phase) => (
              <div
                key={phase.step}
                className="merrix-card-shadow rounded-2xl border border-teal-900/10 bg-white p-4 sm:p-6"
              >
                <span className="merrix-3d-icon inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#0d9b8c] text-xs font-extrabold text-white">
                  {phase.step}
                </span>
                <h3 className="mt-3 sm:mt-4 text-sm sm:text-base font-bold leading-snug text-[#0f2942]">
                  {phase.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-xs leading-relaxed text-[#486581]">
                  {phase.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA Banner */}
      <section className="bg-gradient-to-r from-[#073a3e] via-[#0a6b63] to-[#0d9b8c] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
                <span className="h-0.5 w-6 bg-teal-200" />
                <span>{CORE_SERVICES.length} Integrated Verticals</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Need a Tailored Pharma or Testing Proposal?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Share your formulation, regulatory, or analytical scope with our
                Delhi technical team for a structured project plan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-bold text-[#073a3e] hover:bg-[#e6f7f5]"
              >
                Request Consultation
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                View Product Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
