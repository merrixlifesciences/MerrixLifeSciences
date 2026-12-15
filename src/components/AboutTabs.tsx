"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useContent } from "./ContentProvider";

const TAB_IDS = ["vision", "merrixology", "values"] as const;

type TabId = (typeof TAB_IDS)[number];

function Rule() {
  return <span className="mt-4 block h-0.5 w-[90px] bg-[#c9510c]" />;
}

function Picture({
  src,
  alt,
  className,
  position = "object-center",
}: {
  src: string;
  alt: string;
  className: string;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-slate-100 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        className={`object-cover ${position}`}
      />
    </div>
  );
}

export function AboutTabs() {
  const { aboutTabs, aboutVision, aboutMerrixology, aboutValues } = useContent();
  const TABS = [
    { id: TAB_IDS[0], label: aboutTabs.tabVision },
    { id: TAB_IDS[1], label: aboutTabs.tabMerrixology },
    { id: TAB_IDS[2], label: aboutTabs.tabValues },
  ];
  const [active, setActive] = useState<TabId>("vision");
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  /** Left and right arrows move between tabs. */
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + TABS.length) % TABS.length;
    setActive(TABS[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Vision and values"
        className="flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_#e2e8f0] sm:gap-3"
      >
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-controls={`panel-${tab.id}`}
            aria-selected={active === tab.id}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`cursor-pointerwhitespace-nowrap border-b-[3px] px-3 py-4 text-base font-bold transition-colors sm:px-7 sm:text-lg ${
              active === tab.id
                ? "border-[#c9510c] text-[#b04508]"
                : "border-transparent text-black hover:text-[#b04508]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="panel-vision"
        aria-labelledby="tab-vision"
        hidden={active !== "vision"}
        className="pt-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          <div>
            <p className="text-xl leading-relaxed text-[#111]">
              {aboutVision.text}
            </p>
            <Rule />
          </div>
          <Picture
            src={aboutVision.image}
            alt={aboutVision.imageAlt}
            className="aspect-[3/2] lg:col-span-2"
          />
        </div>
      </div>

      <div
        role="tabpanel"
        id="panel-merrixology"
        aria-labelledby="tab-merrixology"
        hidden={active !== "merrixology"}
        className="pt-8"
      >
        <p className="text-base leading-relaxed text-[#111]">
          {aboutMerrixology.intro}
        </p>
        <Rule />
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-3">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-2">
            {aboutMerrixology.items.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl text-[#b04508]">{item.title}</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base text-[#111]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Picture
            src={aboutMerrixology.image}
            alt={aboutMerrixology.imageAlt}
            className="aspect-[4/3]"
            position="object-[center_18%]"
          />
        </div>
      </div>

      <div
        role="tabpanel"
        id="panel-values"
        aria-labelledby="tab-values"
        hidden={active !== "values"}
        className="pt-8"
      >
        <p className="text-base leading-relaxed text-[#111]">
          {aboutValues.intro}
        </p>
        <Rule />
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-3">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-2">
            {aboutValues.items.map((value) => (
              <div key={value.title}>
                <dt className="text-xl text-[#b04508]">{value.title}</dt>
                <dd className="mt-3 text-base leading-relaxed text-[#111]">
                  {value.text}
                </dd>
              </div>
            ))}
          </dl>
          <Picture
            src={aboutValues.image}
            alt={aboutValues.imageAlt}
            className="aspect-[4/3]"
          />
        </div>
      </div>
    </div>
  );
}
