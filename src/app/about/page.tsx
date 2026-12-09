import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { PartnerBadges } from "@/components/PartnerBadges";
import {
  BoxIcon,
  FlaskIcon,
  GlobeIcon,
  HandshakeIcon,
  LightbulbIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Merrix Life Sciences, our New Delhi corporate office in Okhla Phase-1, and our commitment to WHO-GMP, ISO, and CDSCO pharmaceutical standards.",
};

const IMPACT_METRICS = [
  {
    value: "60+",
    label: "Countries Served",
    icon: "globe" as const,
  },
  {
    value: "50+",
    label: "Global Partners",
    icon: "handshake" as const,
  },
  {
    value: "10+",
    label: "Product Categories",
    icon: "box" as const,
  },
  {
    value: "100%",
    label: "Batch Traceability",
    icon: "shield" as const,
  },
];

const PURPOSE_PILLARS = [
  {
    title: "Our Mission",
    subtitle: "Clinical Care First",
    text: "To deliver safe, efficacious, and affordable pharmaceutical formulations and analytical services that elevate clinical care standards worldwide.",
    icon: "lightbulb" as const,
  },
  {
    title: "Our Vision",
    subtitle: "Global Reach & Trust",
    text: "To be a globally trusted life sciences partner recognized for formulation precision, regulatory transparency, and supply resilience.",
    icon: "globe" as const,
  },
  {
    title: "Quality Commitment",
    subtitle: "Zero-Compromise QA",
    text: "Rigorous batch release discipline backed by GLP-compliant instrumentation, traceable documentation, and continuous quality auditing.",
    icon: "shield" as const,
  },
];

const GOVERNANCE_STEPS = [
  {
    step: "01",
    title: "Formulation Science",
    description:
      "Stability-driven development across tablets, capsules, sterile injectables, and targeted nutraceutical platforms.",
  },
  {
    step: "02",
    title: "Analytical Validation",
    description:
      "Method transfer, impurity profiling, and ICH stability testing inside calibrated laboratory environments.",
  },
  {
    step: "03",
    title: "Regulatory Documentation",
    description:
      "Complete CTD/ACTD dossiers and technical files aligned with WHO, ISO, GMP, GLP, and CDSCO requirements.",
  },
  {
    step: "04",
    title: "Global Supply & Logistics",
    description:
      "Temperature-monitored packaging and dependable institutional delivery across domestic and international markets.",
  },
];

function MetricIcon({
  name,
}: {
  name: "globe" | "handshake" | "box" | "shield";
}) {
  switch (name) {
    case "globe":
      return <GlobeIcon className="h-8 w-8" />;
    case "handshake":
      return <HandshakeIcon className="h-8 w-8" />;
    case "box":
      return <BoxIcon className="h-8 w-8" />;
    case "shield":
      return <ShieldCheckIcon className="h-8 w-8" />;
  }
}

function PillarIcon({
  name,
}: {
  name: "lightbulb" | "globe" | "shield";
}) {
  switch (name) {
    case "lightbulb":
      return <LightbulbIcon className="h-6 w-6" />;
    case "globe":
      return <GlobeIcon className="h-6 w-6" />;
    case "shield":
      return <ShieldCheckIcon className="h-6 w-6" />;
  }
}

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Merrix Life Sciences"
        title="Science-Led Quality, Built for Global Healthcare"
        description="Headquartered in Okhla Phase-1, New Delhi, Merrix Life Sciences delivers compliant pharmaceutical formulations, laboratory testing services, and integrated life science solutions."
        breadcrumb="About Us"
        backgroundImage="/images/insight-rd.jpg"
      />

      {/* 1. CORPORATE HEADQUARTERS & OVERVIEW */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>Our Corporate Headquarters</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                Advancing Health Through Rigorous Compliance
              </h2>

              <p className="text-[17px] leading-relaxed text-[#486581]">
                Merrix Life Sciences bridges pharmaceutical formulation science,
                quality testing, and reliable institutional distribution. Every
                product and analytical protocol we deliver is governed by
                documented quality systems aligned with WHO, ISO, GMP, GLP, and
                CDSCO guidelines.
              </p>

              <p className="hidden sm:block text-[17px] leading-relaxed text-[#486581]">
                From sterile injectables and oral solid dosage forms to
                validated research reagents and contract analytical support, our
                teams work closely with healthcare providers, hospitals, and
                global partners across more than 60 countries.
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2">
                {[
                  "WHO-GMP & ISO Aligned Systems",
                  "Dedicated Regulatory Dossier Team",
                  "Validated Analytical & Stability Labs",
                  "Cold-Chain & Institutional Supply",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 sm:gap-3 rounded-xl border border-teal-900/10 bg-[#f3fbfb] px-3 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold text-[#0f2942]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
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
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-teal-900/10 bg-white p-3.5 merrix-card-shadow">
                <div className="relative aspect-[954/1024] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/merrix-building.jpg"
                    alt="Merrix Life Sciences Corporate Facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#0f2942] shadow-sm backdrop-blur-xs">
                    <span className="h-2 w-2 rounded-full bg-[#0d9b8c]" />
                    <span>Okhla Phase-1, New Delhi</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-[#073a3e] to-[#0a5c56] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-teal-300">
                      <MapPinIcon className="h-5 w-5" />
                    </span>
                    <div className="text-xs leading-relaxed text-teal-50">
                      <div className="mb-0.5 font-bold uppercase tracking-wider text-white">
                        {COMPANY.name}
                      </div>
                      {COMPANY.addressLine}
                    </div>
                  </div>
                  <a
                    href={COMPANY.phoneHref}
                    className="merrix-3d-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0d9b8c] px-4 py-2 text-xs font-bold text-white hover:bg-[#14b8a6]"
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                    <span>{COMPANY.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS STRIP */}
      <section className="border-y border-teal-900/10 bg-[#f3fbfb] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:gap-0 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric, index) => (
              <div
                key={metric.label}
                className="relative flex flex-col items-center rounded-2xl bg-white/70 px-4 py-5 text-center sm:rounded-none sm:bg-transparent sm:px-5"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-14 w-px bg-teal-900/15"
                  />
                )}
                <div className="text-[#0d9b8c]">
                  <MetricIcon name={metric.icon} />
                </div>
                <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0d9b8c] sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#0f2942]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MISSION, VISION & QUALITY COMMITMENT */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Our Purpose &amp; Values</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              Built on Precision, Driven by Integrity
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 md:gap-6">
            {PURPOSE_PILLARS.map((card, idx) => (
              <div
                key={card.title}
                className={`group rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-4 sm:p-6 md:p-7 merrix-card-shadow transition-all duration-300 hover:-translate-y-1 ${
                  idx === PURPOSE_PILLARS.length - 1
                    ? "col-span-2 md:col-span-1"
                    : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="merrix-3d-icon flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                    <PillarIcon name={card.icon} />
                  </div>
                  <span className="hidden sm:inline-block text-[12px] font-bold uppercase tracking-widest text-[#0d9b8c]">
                    {card.subtitle}
                  </span>
                </div>
                <h3 className="mt-3 sm:mt-5 text-base sm:text-xl font-extrabold text-[#0f2942]">
                  {card.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[#486581]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. QUALITY & REGULATORY EXCELLENCE SPLIT */}
      <section className="bg-[#f3fbfb] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-teal-900/10 bg-white p-3 merrix-card-shadow">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/cat-analytical.jpg"
                    alt="Merrix Life Sciences Analytical Testing Laboratory"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#f3fbfb] px-4 py-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0d9b8c] text-white">
                    <FlaskIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                      Laboratory Discipline
                    </p>
                    <p className="text-sm font-bold text-[#0f2942]">
                      WHO-GMP, ISO 9001 &amp; GLP Aligned Protocols
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                  <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                  <span>Quality &amp; Regulatory Governance</span>
                </div>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                  End-to-End Governance Across Every Batch
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {GOVERNANCE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-teal-900/10 bg-white p-4 sm:p-5 merrix-card-shadow"
                  >
                    <span className="inline-block rounded-full bg-[#e6f7f5] px-2.5 sm:px-3 py-1 text-xs font-extrabold tracking-widest text-[#0d9b8c]">
                      {item.step}
                    </span>
                    <h3 className="mt-2.5 sm:mt-3 text-sm sm:text-base font-bold leading-snug text-[#0f2942]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#486581]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PARTNERSHIP CTA BANNER */}
      <section className="bg-gradient-to-r from-[#073a3e] via-[#0a6b63] to-[#0d9b8c] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
                <span className="h-0.5 w-6 bg-teal-200" />
                <span>Partner With Us</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ready to Collaborate With Merrix Life Sciences?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Connect with our regulatory, formulation, and institutional
                supply teams in New Delhi for product inquiries or technical
                partnerships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-bold text-[#073a3e] hover:bg-[#e6f7f5]"
              >
                Partner With Merrix
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
