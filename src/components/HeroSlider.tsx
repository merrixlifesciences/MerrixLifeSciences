"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useContent } from "./ContentProvider";
import type { ContentMap } from "@/lib/content/defaults";
import {
  BoxIcon,
  FlaskIcon,
  HandshakeIcon,
  HeartIcon,
  LightbulbIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PillsIcon,
  ShieldCheckIcon,
  TruckIcon,
  UsersIcon,
} from "./Icons";
import { RayBadge } from "./RayBadge";

/** Navy wave with an orange edge along the bottom of a text slide. */
function Wave({ id }: { id: number }) {
  // Each slide needs its own gradient id.
  const navy = `wave-navy-${id}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 w-full lg:h-[88px]"
      viewBox="0 0 1900 90"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={navy} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d3158" />
          <stop offset="1" stopColor="#061c38" />
        </linearGradient>
      </defs>
      <path d="M0 4C260 50 620 82 950 84C1300 82 1640 52 1900 30V90H0Z" fill={`url(#${navy})`} />
      <path d="M1180 86C1460 68 1700 34 1900 2V24C1690 52 1460 78 1180 86Z" fill="#e8690f" />
    </svg>
  );
}

/** Faint molecule drawing behind the headline. */
function Molecules({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute hidden text-slate-300/70 lg:block ${className}`}
      viewBox="0 0 220 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M40 30 70 13l30 17v34L70 81 40 64ZM100 64l30 17v34l-30 17-30-17V81M130 81l30-17 30 17M40 30 14 18M70 132v30" />
      {[[40, 30], [100, 30], [70, 81], [130, 115], [190, 81], [14, 18], [70, 162]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

/** Same width and side gaps as the page sections below the slider. */
const BOX = "mx-auto w-full max-w-[1188px] px-4 sm:px-6";

/** Headline, crowd graphic and a band of figures. */
function CrowdSlide() {
  const { hero, heroFirst } = useContent();
  const GLOBAL_STATS = hero.stats;
  return (
    <div
      className={`${BOX} grid h-full content-center gap-x-8 gap-y-4 pb-12 pt-6 lg:grid-cols-2 lg:gap-y-6 lg:pb-14 lg:pt-10`}
    >
      <h1 className="self-end text-[clamp(30px,3.5vw,52px)] font-extrabold uppercase leading-[1.08] tracking-tight text-black">
        <span className="block">{heroFirst.line1}</span>
        <span className="block">{heroFirst.line2}</span>
        <span className="block">{heroFirst.line3}</span>
        <span className="mt-2 block text-[0.82em] leading-[1.15] text-[#c9510c]">
          <span className="block">{heroFirst.gold1}</span>
          <span className="block">{heroFirst.gold2}</span>
        </span>
      </h1>

      <div className="relative aspect-5/4 w-full overflow-hidden rounded-2xl shadow-[0_20px_50px_-20px_rgba(15,41,66,0.5)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <Image
          src={heroFirst.image}
          alt={heroFirst.imageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1023px) 100vw, 570px"
          className="object-cover object-top"
        />
      </div>

      <dl className="grid grid-cols-2 gap-3 self-start rounded-2xl bg-[#c9510c] px-4 py-3 text-white sm:flex sm:flex-row sm:gap-8 sm:justify-self-start sm:rounded-full sm:pl-6 sm:pr-10 lg:col-start-1">
        {GLOBAL_STATS.map((stat) => (
          <div key={stat.label} className="flex min-w-0 items-center gap-2 sm:gap-3">
            <RayBadge className="h-9 w-9 shrink-0 sm:h-12 sm:w-12">
              {stat.icon === "pin" ? (
                <MapPinIcon className="h-5 w-5" />
              ) : (
                <BoxIcon className="h-5 w-5" />
              )}
            </RayBadge>
            <div className="flex flex-col-reverse font-extrabold uppercase leading-tight">
              <dt className="text-[11px] sm:text-[13px] xl:text-[15px]">{stat.label}</dt>
              <dd className="text-[17px] sm:text-[22px] xl:text-[26px]">{stat.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The icon names an admin can pick for a card (see the hero section in schema.ts). */
const CARD_ICONS: Record<string, typeof BoxIcon> = {
  box: BoxIcon,
  flask: FlaskIcon,
  handshake: HandshakeIcon,
  shield: ShieldCheckIcon,
  bulb: LightbulbIcon,
  users: UsersIcon,
  truck: TruckIcon,
  heart: HeartIcon,
  pills: PillsIcon,
  phone: PhoneIcon,
  mail: MailIcon,
  pin: MapPinIcon,
};

/** Width of the text side of a slide. */
const TEXT_BOX = "mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-[min(7vw,134px)]";

/** The three short links under the buttons. */
function FeatureRow() {
  const cards = useContent().hero.cards.slice(0, 3);

  return (
    <div className={`${TEXT_BOX} relative z-10 pb-14 lg:pb-[92px]`}>
      <ul className="grid grid-cols-3 gap-2 lg:flex lg:w-[60%] lg:gap-0">
        {cards.map((card) => {
          const Icon = CARD_ICONS[card.icon] ?? BoxIcon;
          return (
            <li
              key={card.title}
              className="min-w-0 lg:border-l lg:border-slate-200 lg:px-4 lg:first:border-l-0 lg:first:pl-0 xl:px-4"
            >
              <Link href={card.href} className="group flex flex-col items-center gap-2 text-center lg:items-start lg:text-left xl:flex-row xl:items-center xl:gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdeee2] text-[#d45b0b] transition-colors group-hover:bg-[#c9510c] group-hover:text-white xl:h-12 xl:w-12">
                  <Icon className="h-6 w-6 xl:h-7 xl:w-7" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-bold leading-tight text-[#0a1f38] group-hover:text-[#c9510c] lg:text-base xl:text-lg">
                    {card.title}
                  </span>
                  <span className="mt-0.5 hidden text-sm leading-snug text-[#3f4752] lg:block">{card.text}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Headline and buttons on the left, a slanted photo on the right. */
function TextSlide({ slide, id }: { slide: ContentMap["hero"]["slides"][number]; id: number }) {
  // A full stop at the end of the headline is picked out in orange.
  const dotted = slide.title.endsWith(".");
  const slant = "lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] xl:[clip-path:polygon(40%_0,100%_0,100%_100%,0_100%)]";

  return (
    <div className="relative flex h-full flex-col bg-gradient-to-br from-white via-white to-[#f1f5f9]">
      <Molecules className="-left-6 top-2 w-44" />
      <Molecules className="left-[50%] top-12 w-56 opacity-70" />

      <div className={`${TEXT_BOX} relative z-10 flex flex-1 flex-col justify-center pb-8 pt-8 lg:pt-10`}>
        <div className="lg:w-[60%]">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#c9510c] lg:text-lg">
            <span aria-hidden="true" className="h-0.5 w-10 bg-[#e8690f] lg:w-16" />
            {slide.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(40px,4.9vw,92px)] font-extrabold leading-[1.05] tracking-tight text-[#051a34]">
            {dotted ? slide.title.slice(0, -1) : slide.title}
            {dotted && <span className="text-[#e8690f]">.</span>}
          </h2>
          <p className="mt-4 max-w-[22.5em] text-[clamp(17px,1.9vw,32px)] leading-snug text-[#3f4752]">{slide.text}</p>
          <div className="mt-7 flex flex-wrap gap-3 lg:gap-5">
            {slide.button && (
              <Link
                href={slide.href || "/about"}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#e8690f] to-[#c9510c] px-7 py-3 text-base font-semibold text-white shadow-[0_10px_20px_-10px_rgba(201,81,12,0.8)] transition hover:brightness-95 xl:px-11 xl:py-4 xl:text-xl"
              >
                {slide.button}
              </Link>
            )}
            {slide.button2 && (
              <Link
                href={slide.href2 || "/products"}
                className="inline-flex items-center rounded-full border border-[#0f2942] bg-white px-7 py-3 text-base font-semibold text-[#0a1f38] transition-colors hover:bg-[#0f2942] hover:text-white xl:px-10 xl:py-4 xl:text-xl"
              >
                {slide.button2}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Under the text on phones, filling the right side on wide screens. */}
      <div className="relative mb-8 aspect-[6/5] max-h-[420px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:aspect-auto lg:max-h-none lg:w-[46%] xl:w-[44%]">
        <div aria-hidden="true" className={`absolute inset-0 hidden -translate-x-10 bg-[#e9eff5] lg:block ${slant}`} />
        <div className={`absolute inset-0 bg-[#e8690f] ${slant}`}>
          <div className={`absolute inset-0 overflow-hidden bg-slate-100 lg:left-[7px] ${slant}`}>
            <Image
              src={slide.image || "/images/hero-slide-vials.jpg"}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 44vw"
              className="object-cover object-[50%_35%] lg:object-[85%_50%]"
            />
          </div>
        </div>
      </div>

      <FeatureRow />
      <Wave id={id} />
    </div>
  );
}

export function HeroSlider() {
  const HERO_SLIDES = useContent().hero.slides;
  const SLIDE_COUNT = HERO_SLIDES.length + 1;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // `active` is a dependency so that picking a slide restarts the timer.
    const timer = window.setTimeout(
      () => setActive((active + 1) % SLIDE_COUNT),
      6000
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, SLIDE_COUNT]);

  const slides = [
    <CrowdSlide key="crowd" />,
    ...HERO_SLIDES.map((slide, index) => (
      <TextSlide key={slide.title} slide={slide} id={index} />
    )),
  ];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative overflow-hidden bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* All slides share one grid cell, so the tallest one sets the height. */}
      <div className="grid min-h-[560px] lg:min-h-[clamp(580px,36vw,700px)]">
        {slides.map((slide, index) => {
          const isActive = index === active;
          return (
            // The old slide leaves before the new one appears, so headlines never overlap.
            <div
              key={slide.key}
              inert={!isActive}
              className={`col-start-1 row-start-1 transition-opacity ${
                isActive
                  ? "opacity-100 delay-300 duration-500"
                  : "opacity-0 duration-300"
              }`}
            >
              {slide}
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-2.5 z-20 flex justify-center">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
            className="flex h-6 w-6 cursor-pointer items-center justify-center"
          >
            <span
              className={`h-3 w-3 rounded-full ${index === active ? "bg-[#e8690f]" : "bg-slate-300"}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
