"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useContent } from "./ContentProvider";

/** Three points along a line. All cards show on desktop, one at a time on mobile. */
export function AboutJourney() {
  const STEPS = useContent().aboutJourney.steps;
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
                alt={step.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover object-center"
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
