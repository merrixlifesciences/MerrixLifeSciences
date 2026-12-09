import React from "react";
import Image from "next/image";
import { QUALITY_PARTNERS } from "@/data/site";

export function PartnerBadges() {
  const marqueeItems = [...QUALITY_PARTNERS, ...QUALITY_PARTNERS];

  return (
    <section className="bg-white py-14 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
          <span className="h-0.5 w-6 bg-[#0d9b8c]" />
          <span>Our Partners &amp; Quality Standards</span>
        </div>

        <div className="relative mt-7 overflow-hidden py-2">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-white to-transparent"
          />

          <div className="merrix-marquee-rtl">
            {marqueeItems.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                aria-hidden={index >= QUALITY_PARTNERS.length}
                className="mr-4 flex h-24 w-[175px] shrink-0 items-center justify-center rounded-2xl border border-teal-900/10 bg-white px-4 py-3 merrix-card-shadow transition-colors hover:border-[#0d9b8c]/45 sm:mr-5 sm:h-28 sm:w-[210px] lg:w-[230px]"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={partner.image}
                    alt={index < QUALITY_PARTNERS.length ? partner.name : ""}
                    fill
                    sizes="(max-width: 640px) 175px, 230px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
