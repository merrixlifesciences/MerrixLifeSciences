"use client";

import React, { useState } from "react";
import Image from "next/image";

const STEPS = [
  {
    title: "Diversified Portfolio",
    image: "/images/cat-nutraceuticals.jpg",
    alt: "Tablets",
    position: "object-center",
    text: "Our portfolio covers pharmaceuticals, sterile injectables, nutraceuticals and healthcare products, in dosage forms such as film-coated tablets, sustained release capsules, softgels, injections and infusions.",
  },
  {
    title: "Driven by Innovation",
    image: "/images/insight-rd.jpg",
    alt: "A scientist looking at a test tube",
    position: "object-[75%_center]",
    text: "Our formulation scientists work on stable, patient-friendly medicines, from pre-formulation studies and process validation to technology transfer and regulatory dossiers in CTD and ACTD formats.",
  },
  {
    title: "Footprint",
    image: "/images/story.jpg",
    alt: "A team discussing medicine packaging in an office",
    position: "object-center",
    text: "From our corporate office in Okhla Phase-1, New Delhi, we work with hospitals, healthcare providers and distribution partners in India and abroad, with temperature-monitored packaging and dependable institutional supply.",
  },
];

/** Three points along a line. All cards show on desktop, one at a time on mobile. */
export function AboutJourney() {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative mx-auto grid max-w-[760px] grid-cols-3">
        {/* The line joining the three dots. */}
        <span
          aria-hidden="true"
          className="absolute bottom-[11px] left-[16.66%] right-[16.66%] h-px bg-slate-400"
        />
        {STEPS.map((step, index) => (
          <button
            key={step.title}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`relative flex cursor-pointer flex-col items-center justify-end gap-4 px-1 text-center text-base font-bold leading-snug sm:text-lg ${
              active === index ? "text-[#b04508]" : "text-[#5f6b6d]"
            }`}
          >
            <span className="max-w-[200px]">{step.title}</span>
            <span
              aria-hidden="true"
              className={`h-6 w-6 rounded-full border-2 ring-2 ring-inset ring-white ${
                active === index
                  ? "border-[#c9510c] bg-[#c9510c]"
                  : "border-slate-500 bg-slate-500"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {STEPS.map((step, index) => (
          <article
            key={step.title}
            className={`rounded-2xl bg-white p-5 transition-shadow ${
              active === index
                ? "shadow-[0_10px_34px_rgba(0,0,0,0.2)]"
                : "hidden shadow-[0_2px_14px_rgba(0,0,0,0.08)] lg:block"
            }`}
          >
            <h3 className="sr-only">{step.title}</h3>
            <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
              <Image
                src={step.image}
                alt={step.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className={`object-cover ${step.position}`}
              />
            </div>
            <p className="mt-4 text-base leading-relaxed text-[#333]">
              {step.text}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
