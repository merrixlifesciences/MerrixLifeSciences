import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ADVANTAGE_POINTS,
  COMPANY,
  CORE_SERVICES,
  GLOBAL_STATS,
  HERO_TRUST_ITEMS,
  KEY_OFFERINGS,
  PROCESS_STEPS,
} from "@/data/site";
import {
  BoxIcon,
  BuildingIcon,
  ClipboardCheckIcon,
  CogShieldIcon,
  DnaIcon,
  FactoryIcon,
  FlaskIcon,
  GearIcon,
  GlobeIcon,
  HandshakeIcon,
  LayersGlobeIcon,
  LightbulbIcon,
  MapPinIcon,
  ShieldCheckIcon,
  TruckIcon,
  UsersIcon,
} from "@/components/Icons";
import { InsightsSection } from "@/components/InsightsSection";
import { PartnerBadges } from "@/components/PartnerBadges";
import { ProficiencyTestingSection } from "@/components/ProficiencyTestingSection";

function TrustIcon({
  name,
}: {
  name: "flask" | "shield" | "layers" | "users";
}) {
  switch (name) {
    case "flask":
      return <FlaskIcon className="h-6 w-6" />;
    case "shield":
      return <ShieldCheckIcon className="h-6 w-6" />;
    case "layers":
      return <LayersGlobeIcon className="h-6 w-6" />;
    case "users":
      return <UsersIcon className="h-6 w-6" />;
  }
}

function ServiceIcon({
  name,
}: {
  name: "flask" | "cog-shield" | "factory" | "truck" | "consulting";
}) {
  switch (name) {
    case "flask":
      return <FlaskIcon className="h-9 w-9" />;
    case "cog-shield":
      return <CogShieldIcon className="h-9 w-9" />;
    case "factory":
      return <FactoryIcon className="h-9 w-9" />;
    case "truck":
      return <TruckIcon className="h-9 w-9" />;
    case "consulting":
      return <UsersIcon className="h-9 w-9" />;
  }
}

function ProcessIcon({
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

function StatIcon({ name }: { name: "globe" | "handshake" | "cube" }) {
  switch (name) {
    case "globe":
      return <GlobeIcon className="h-8 w-8" />;
    case "handshake":
      return <HandshakeIcon className="h-8 w-8" />;
    case "cube":
      return <BoxIcon className="h-8 w-8" />;
  }
}

function OfferingCard({
  title,
  description,
  image,
  href,
  spanFullMobile = false,
}: {
  title: string;
  description: string;
  image: string;
  href: string;
  spanFullMobile?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex overflow-hidden rounded-2xl border border-teal-900/10 bg-white merrix-card-shadow transition-all hover:-translate-y-0.5 hover:border-[#0d9b8c]/45 sm:min-h-[126px] sm:flex-row sm:items-stretch ${
        spanFullMobile ? "col-span-2 flex-row items-stretch lg:col-span-1" : "flex-col"
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden bg-slate-50 sm:h-auto sm:w-[44%] ${
          spanFullMobile ? "w-[44%]" : "h-24 w-full"
        }`}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 48vw, 190px"
          className="object-cover scale-[1.06] transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className={`pointer-events-none absolute bg-gradient-to-l from-white to-transparent sm:inset-y-0 sm:right-0 sm:w-5 ${
            spanFullMobile
              ? "inset-y-0 right-0 w-5"
              : "inset-x-0 bottom-0 h-4 bg-gradient-to-t sm:inset-x-auto sm:h-auto"
          }`}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-3 sm:px-4 sm:py-4">
        <h3 className="text-[14.5px] sm:text-[17px] font-bold leading-snug text-[#0f2942] transition-colors group-hover:text-[#0d9b8c]">
          {title}
        </h3>
        <p className="mt-1 text-[12px] sm:text-[14px] leading-snug text-[#486581]">
          {description}
        </p>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const leftOfferings = KEY_OFFERINGS.filter((o) => o.column === "left");
  const centerBottomOffering = KEY_OFFERINGS.find(
    (o) => o.column === "center-bottom"
  );
  const rightOfferings = KEY_OFFERINGS.filter((o) => o.column === "right");

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#eff6fe] pb-18 pt-12 sm:pb-24 sm:pt-14 lg:h-[clamp(510px,calc(100svh-7rem),620px)] lg:pb-20 lg:pt-12">
        {/* Full-bleed seamless hero background visual (all viewports) */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-scientist.jpg"
            alt="Merrix Life Sciences Pharmaceutical Researcher"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_20%] sm:object-[80%_30%] lg:object-[right_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#eff6fe]/95 via-[#eff6fe]/82 to-[#eff6fe]/45 lg:hidden" />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-[#eff6fe]/90 via-[#eff6fe]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-8 lg:h-6 bg-gradient-to-t from-white/85 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Hero Copy inside readable left ice zone */}
            <div className="lg:col-span-5 max-w-[430px] space-y-5 pb-4">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.2em] text-[#0d9b8c]">
                INNOVATION · QUALITY · COMPLIANCE
              </p>

              <h1 className="text-[34px] leading-[1.15] font-extrabold tracking-tight text-[#0f2942] sm:text-5xl lg:text-[50px] lg:leading-[1.1]">
                Advanced Pharma Solutions for a{" "}
                <span className="text-[#0d9b8c]">Healthier World</span>
              </h1>

              <p className="max-w-[390px] text-[16.5px] leading-relaxed text-[#334e68] lg:text-[#486581] sm:text-lg">
                High-quality pharmaceutical products, reliable testing, and
                end-to-end life science solutions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/services"
                  className="merrix-3d-btn inline-flex items-center justify-center rounded-full bg-[#0d9b8c] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0a8275]"
                >
                  Our Services
                </Link>
                <Link
                  href="/about"
                  className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/95 px-6 py-3 text-sm font-semibold text-[#0f2942] hover:border-[#0d9b8c] hover:text-[#0d9b8c]"
                >
                  About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Trust Strip */}
      <div className="relative z-10 -mt-8 sm:-mt-10 lg:-mt-11 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-2xl border border-teal-900/10 bg-white py-2 px-2 merrix-card-shadow sm:grid-cols-2 sm:divide-y-0 sm:gap-2 sm:py-2.5 lg:grid-cols-4 lg:gap-0 lg:divide-x">
          {HERO_TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-start sm:justify-center gap-3 px-4 py-2 sm:py-1.5"
            >
              <div className="merrix-3d-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c]">
                <TrustIcon name={item.icon} />
              </div>
              <p className="text-[15px] font-bold text-[#0f2942] leading-tight">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. PROFICIENCY TESTING SECTION */}
      <ProficiencyTestingSection />

      {/* 3. ABOUT US SECTION */}
      <section className="pt-8 pb-14 lg:pt-10 lg:pb-16 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>About Us</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                {COMPANY.name}
              </h2>

              <p className="text-[17px] leading-relaxed text-[#486581]">
                A Delhi-based life sciences company dedicated to delivering
                high-quality pharmaceuticals, testing services, and
                research-driven solutions for better healthcare outcomes.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  "Quality & Compliance Focused",
                  "Research-Driven Approach",
                  "Global Quality Standards",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm font-semibold text-[#0f2942]"
                  >
                    <span className="merrix-3d-icon flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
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
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="merrix-3d-btn-light inline-flex items-center justify-center rounded-full border border-[#0d9b8c]/50 bg-white px-6 py-2.5 text-sm font-semibold text-[#0f2942] hover:border-[#0d9b8c] hover:bg-[#0d9b8c] hover:text-white"
                >
                  Know More
                </Link>
              </div>
            </div>

            {/* Right Visual + Floating HQ Address Card */}
            <div className="relative lg:col-span-7 pt-1 sm:pt-5 sm:pr-6">
              <div className="relative aspect-[1024/643] w-full overflow-hidden">
                <Image
                  src="/images/pharma-vials.jpg"
                  alt="Sterile pharmaceutical vials"
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-contain object-left"
                />
              </div>

              {/* Floating Teal Corporate HQ Card */}
              <Link
                href="/contact"
                aria-label="Corporate Office at Okhla Phase-1, New Delhi"
                className="mt-4 block rounded-[28px] bg-gradient-to-br from-[#14b8a6] to-[#009688] p-6 text-white merrix-soft-shadow transition-transform duration-300 hover:-translate-y-0.5 sm:mt-0 sm:absolute sm:top-0 sm:right-0 sm:w-[240px] lg:w-[255px] z-10"
              >
                <div className="flex justify-center text-white/95">
                  <BuildingIcon className="h-9 w-9" />
                </div>

                <div className="mt-4 flex items-start gap-2.5 text-[14.5px] font-medium leading-relaxed text-white">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#0d9b8c]">
                    <MapPinIcon className="h-3 w-3" />
                  </span>
                  <div>
                    {COMPANY.addressFormatted.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES */}
      <section className="bg-[#f3fbfb] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Our Core Services</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              End-to-End Life Science Solutions
            </h2>
          </div>

          <div className="mt-9 rounded-2xl border border-teal-900/10 bg-white px-2 py-2 sm:py-3 merrix-card-shadow">
            <div className="grid grid-cols-2 lg:grid-cols-5">
              {CORE_SERVICES.map((service, index) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className={`group relative flex flex-col items-center justify-center px-3 py-4 sm:px-4 sm:py-5 text-center transition-colors hover:bg-[#f2fbfa] lg:rounded-xl ${
                    index < CORE_SERVICES.length - 1
                      ? "border-b border-slate-100 lg:border-b-0"
                      : ""
                  } ${
                    index % 2 === 1
                      ? "border-l border-slate-100 lg:border-l-0"
                      : ""
                  } ${
                    index === CORE_SERVICES.length - 1
                      ? "col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-14 w-px bg-teal-900/15"
                    />
                  )}
                  <div className="text-[#0d9b8c] transition-transform duration-300 group-hover:scale-110">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-2.5 sm:mt-3 max-w-[165px] text-[14.5px] sm:text-[16px] font-bold leading-snug text-[#0f2942] transition-colors group-hover:text-[#0d9b8c]">
                    {service.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR KEY OFFERINGS BENTO */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Our Key Offerings</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              Comprehensive Solutions Across the Value Chain
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-fr lg:grid-cols-3">
            {/* Featured Teal Our Products (Top full width on mobile/tablet; Center Rows 1–2 on desktop) */}
            <Link
              href="/products"
              className="group col-span-2 flex flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#17cbb7] via-[#0ea899] to-[#088a7d] p-6 sm:p-7 text-white merrix-soft-shadow transition-transform hover:-translate-y-0.5 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            >
              <div className="text-white">
                <DnaIcon className="h-10 w-10 sm:h-11 sm:w-11" />
              </div>

              <h3 className="mt-4 sm:mt-5 text-[28px] sm:text-[34px] font-extrabold leading-[1.1]">
                Our
                <br />
                Products
              </h3>
              <p className="mt-2.5 sm:mt-3 max-w-[260px] text-sm leading-relaxed text-teal-50/95">
                A diverse portfolio of trusted and effective formulations,
                injectables, nutraceuticals, and clinical reagents.
              </p>
            </Link>

            {/* Row 1 on desktop / Pair 1 on mobile */}
            {leftOfferings[0] && <OfferingCard {...leftOfferings[0]} />}
            {rightOfferings[0] && <OfferingCard {...rightOfferings[0]} />}

            {/* Row 2 on desktop / Pair 2 on mobile */}
            {leftOfferings[1] && <OfferingCard {...leftOfferings[1]} />}
            {rightOfferings[1] && <OfferingCard {...rightOfferings[1]} />}

            {/* Row 3 on desktop / Pair 3 + full-width final card on mobile */}
            {leftOfferings[2] && <OfferingCard {...leftOfferings[2]} />}
            {centerBottomOffering && (
              <OfferingCard {...centerBottomOffering} />
            )}
            {rightOfferings[2] && (
              <OfferingCard {...rightOfferings[2]} spanFullMobile />
            )}
          </div>
        </div>
      </section>

      {/* 5. OUR PROCESS */}
      <section className="bg-[#f3fbfb] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Our Process</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              From Development to Delivery
            </h2>
          </div>

          <div className="mt-8 lg:mt-14 lg:rounded-2xl lg:border lg:border-teal-900/10 lg:bg-white lg:px-4 lg:pb-6 lg:pt-3 lg:merrix-card-shadow">
            <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-5 lg:gap-0">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className={`relative flex flex-col items-center rounded-2xl border border-teal-900/10 bg-white px-3 py-5 text-center merrix-card-shadow lg:rounded-none lg:border-0 lg:bg-transparent lg:py-0 lg:shadow-none ${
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
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-teal-900/10 bg-[#f3fbfb] text-[#0d9b8c] shadow-[0_10px_22px_-6px_rgba(13,155,140,0.28),inset_0_2px_0_#ffffff] lg:-mt-11 lg:h-16 lg:w-16 lg:bg-white">
                    <ProcessIcon name={step.icon} />
                  </div>
                  <h3 className="mt-3 max-w-[165px] text-[14.5px] sm:text-[15.5px] font-bold leading-snug text-[#0f2942]">
                    {step.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE MERRIX BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#00a191] via-[#00aa9a] to-[#00b0a0] text-white lg:h-[clamp(340px,33.333vw,490px)]">
        {/* Desktop Full-Bleed Seamless Banner Image */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <Image
            src="/images/merrix-advantage-banner.jpg"
            alt="Merrix Life Sciences laboratory and leadership"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Content positioned in the center teal zone */}
        <div className="relative z-10 flex h-full w-full items-center px-6 py-12 sm:px-10 lg:py-8 lg:pl-[33.5%] lg:pr-[27%]">
          <div className="w-full max-w-lg">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-teal-100">
              <span className="h-0.5 w-6 bg-teal-100" />
              <span>Why Choose Merrix</span>
            </div>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              The Merrix Advantage
            </h2>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {ADVANTAGE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-[16.5px] font-medium text-white"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#0d9b8c]">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. GLOBAL PRESENCE & STATS */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
            <div className="lg:col-span-5 lg:pr-8">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>Global Presence &amp; Scale</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                Trusted by Partners Across the Globe
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-3 sm:divide-y-0 lg:col-span-7">
              {GLOBAL_STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className="relative flex flex-col items-center px-5 py-5 text-center"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden absolute left-0 top-1/2 -translate-y-1/2 h-16 w-px bg-slate-200/80 ${index === 0 ? "lg:block" : "sm:block"
                      }`}
                  />
                  <div className="text-[#0d9b8c]">
                    <StatIcon name={stat.icon} />
                  </div>
                  <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0d9b8c] sm:text-[38px]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[15px] font-bold text-[#0f2942]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. LATEST INSIGHTS */}
      <InsightsSection />

      {/* 9. OUR PARTNERS & CERTIFICATIONS */}
      <PartnerBadges />
    </>
  );
}
