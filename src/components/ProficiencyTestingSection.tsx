"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BoxIcon,
  ClipboardCheckIcon,
  FlaskIcon,
  GearIcon,
  GlobeIcon,
  LayersGlobeIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "./Icons";

interface PtCard {
  title: string;
  description: string;
  image: string;
  icon:
    | "flask"
    | "layers"
    | "shield"
    | "users"
    | "clipboard"
    | "gear"
    | "globe"
    | "box";
  href: string;
}

const PT_SLIDES: PtCard[][] = [
  [
    {
      title: "Proficiency Testing Programs",
      description: "Inter-laboratory comparison for accurate results",
      image: "/images/cat-testing.jpg",
      icon: "flask",
      href: "/services",
    },
    {
      title: "Reference Materials (RMs)",
      description: "High-quality materials for method validation",
      image: "/images/insight-rd.jpg",
      icon: "layers",
      href: "/products?category=reagents",
    },
    {
      title: "Method & Process Validation",
      description: "Ensure reliability, consistency and compliance",
      image: "/images/cat-injectables.jpg",
      icon: "shield",
      href: "/services",
    },
    {
      title: "Training & Technical Support",
      description: "Expert guidance for better laboratory performance",
      image: "/images/cat-pharmaceuticals.jpg",
      icon: "users",
      href: "/services",
    },
  ],
  [
    {
      title: "ISO/IEC 17043 Aligned PT",
      description: "Structured rounds for pharmaceutical QC labs",
      image: "/images/cat-analytical.jpg",
      icon: "clipboard",
      href: "/services",
    },
    {
      title: "Analytical Calibration Kits",
      description: "Traceable standards for HPLC & spectroscopy",
      image: "/images/cat-reagents.jpg",
      icon: "gear",
      href: "/products?category=reagents",
    },
    {
      title: "Global Benchmark Reports",
      description: "Statistical z-score & peer evaluation insights",
      image: "/images/insight-launch.jpg",
      icon: "globe",
      href: "/rd",
    },
    {
      title: "Sample Dispatch Logistics",
      description: "Temperature-controlled global PT sample delivery",
      image: "/images/cat-healthcare.jpg",
      icon: "box",
      href: "/services",
    },
  ],
  [
    {
      title: "Microbiology & Sterility PT",
      description: "Validated rounds for cleanroom & sterile labs",
      image: "/images/pharma-vials.jpg",
      icon: "flask",
      href: "/services",
    },
    {
      title: "Impurity Reference Standards",
      description: "Characterized standards for ICH Q3 compliance",
      image: "/images/cat-nutraceuticals.jpg",
      icon: "layers",
      href: "/products?category=reagents",
    },
    {
      title: "Audit Readiness Programs",
      description: "Corrective action reviews & CAPA assistance",
      image: "/images/cat-testing.jpg",
      icon: "shield",
      href: "/about",
    },
    {
      title: "Custom Blind Sample Panels",
      description: "Tailored multi-matrix proficiency study sets",
      image: "/images/cat-reagents.jpg",
      icon: "users",
      href: "/contact",
    },
  ],
];

const HEX_CLIP =
  "polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)";

function PtIcon({
  name,
  className = "h-5 w-5",
}: {
  name: PtCard["icon"];
  className?: string;
}) {
  switch (name) {
    case "flask":
      return <FlaskIcon className={className} />;
    case "layers":
      return <LayersGlobeIcon className={className} />;
    case "shield":
      return <ShieldCheckIcon className={className} />;
    case "users":
      return <UsersIcon className={className} />;
    case "clipboard":
      return <ClipboardCheckIcon className={className} />;
    case "gear":
      return <GearIcon className={className} />;
    case "globe":
      return <GlobeIcon className={className} />;
    case "box":
      return <BoxIcon className={className} />;
  }
}

const ALL_PT_CARDS = PT_SLIDES.flat();
const MOBILE_PT_SLIDES: PtCard[][] = Array.from(
  { length: Math.ceil(ALL_PT_CARDS.length / 2) },
  (_, i) => ALL_PT_CARDS.slice(i * 2, i * 2 + 2)
);

function HexProgramCard({ card }: { card: PtCard }) {
  return (
    <Link
      href={card.href}
      className="group flex flex-col items-center text-center"
    >
      {/* Hexagon Photo with 3D Floating Shadow */}
      <div className="relative flex flex-col items-center">
        <div className="merrix-3d-hex transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]">
          <div
            className="relative h-36 w-36 sm:h-44 sm:w-44 lg:h-48 lg:w-48 overflow-hidden bg-slate-100"
            style={{ clipPath: HEX_CLIP }}
          >
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 180px, 220px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Overlapping 3D Colored Hexagon Icon Badge */}
        <div className="merrix-3d-hex-sm -mt-5 sm:-mt-6 relative z-10 transition-transform duration-300 group-hover:scale-110">
          <div
            className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center bg-white p-[3px]"
            style={{ clipPath: HEX_CLIP }}
          >
            <div
              className="flex h-full w-full items-center justify-center bg-[#dd5f14] text-white"
              style={{ clipPath: HEX_CLIP }}
            >
              <PtIcon name={card.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
        </div>
      </div>

      <h3 className="mt-2.5 sm:mt-3 max-w-[175px] sm:max-w-[220px] text-[14.5px] sm:text-[17.5px] font-bold leading-snug text-[#0f2942] transition-colors group-hover:text-[#dd5f14]">
        {card.title}
      </h3>
      <p className="mt-1 sm:mt-1.5 max-w-[180px] sm:max-w-[240px] text-[12.5px] sm:text-[14.5px] leading-relaxed text-[#486581]">
        {card.description}
      </p>
    </Link>
  );
}

export function ProficiencyTestingSection() {
  const [desktopSlide, setDesktopSlide] = useState(0);
  const [mobileSlide, setMobileSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDesktopSlide((prev) => (prev + 1) % PT_SLIDES.length);
      setMobileSlide((prev) => (prev + 1) % MOBILE_PT_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="bg-white pt-10 pb-10 sm:pt-12 lg:pt-14 lg:pb-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with 3D Hexagon Badge */}
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="merrix-3d-hex-sm shrink-0">
            <div
              className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center bg-[#dd5f14] text-white"
              style={{ clipPath: HEX_CLIP }}
            >
              <FlaskIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#dd5f14] sm:text-[28px]">
              Proficiency Testing
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#486581]">
              Independent, reliable and globally benchmarked testing programs
            </p>
          </div>
        </div>

        {/* Mobile/Tablet Auto-Carousel: 1 Row × 2 Columns */}
        <div className="mt-8 lg:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${mobileSlide * 100}%)` }}
            >
              {MOBILE_PT_SLIDES.map((pair, slideIdx) => (
                <div
                  key={slideIdx}
                  className="grid w-full shrink-0 grid-cols-2 gap-4 sm:gap-8"
                >
                  {pair.map((card) => (
                    <HexProgramCard key={card.title} card={card} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <span aria-hidden="true" className="h-px w-5 bg-slate-200" />
            {MOBILE_PT_SLIDES.map((_, idx) => {
              const isActive = mobileSlide === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show proficiency testing programs pair ${idx + 1}`}
                  aria-pressed={isActive}
                  onClick={() => setMobileSlide(idx)}
                  className="h-2.5 w-2.5 rounded-full transition-transform duration-200 hover:scale-125 cursor-pointer"
                  style={{
                    backgroundColor: isActive ? "#dd5f14" : "#cbd5e1",
                    transform: isActive ? "scale(1.15)" : undefined,
                  }}
                />
              );
            })}
            <span aria-hidden="true" className="h-px w-5 bg-slate-200" />
          </div>
        </div>

        {/* Desktop Auto-Carousel: 1 Row × 4 Columns */}
        <div className="hidden lg:block">
          <div className="mt-10 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${desktopSlide * 100}%)` }}
            >
              {PT_SLIDES.map((slideCards, slideIdx) => (
                <div
                  key={slideIdx}
                  className="grid w-full shrink-0 grid-cols-4 gap-8"
                >
                  {slideCards.map((card) => (
                    <HexProgramCard key={card.title} card={card} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 bg-slate-200" />
            {PT_SLIDES.map((_, idx) => {
              const isActive = desktopSlide === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show proficiency testing programs set ${idx + 1}`}
                  aria-pressed={isActive}
                  onClick={() => setDesktopSlide(idx)}
                  className="h-2.5 w-2.5 rounded-full transition-transform duration-200 hover:scale-125 cursor-pointer"
                  style={{
                    backgroundColor: isActive ? "#dd5f14" : "#cbd5e1",
                    transform: isActive ? "scale(1.15)" : undefined,
                  }}
                />
              );
            })}
            <span aria-hidden="true" className="h-px w-6 bg-slate-200" />
          </div>
        </div>
      </div>
    </section>
  );
}
