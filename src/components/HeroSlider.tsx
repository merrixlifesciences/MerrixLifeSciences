"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useContent } from "./ContentProvider";
import type { ContentMap } from "@/lib/content/defaults";
import {
  BoxIcon,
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

/** The coloured sweep along the bottom of a text slide. */
function Swoosh({ id }: { id: number }) {
  // Each slide needs its own gradient ids.
  const main = `swoosh-main-${id}`;
  const light = `swoosh-light-${id}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] w-full lg:h-full"
      viewBox="0 0 1900 680"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={main} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f2d14" />
          <stop offset="0.5" stopColor="#c9510c" />
          <stop offset="1" stopColor="#ff9d5c" />
        </linearGradient>
        <linearGradient id={light} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c83a2e" />
          <stop offset="0.55" stopColor="#f07a2a" />
          <stop offset="1" stopColor="#ffd9b8" />
        </linearGradient>
      </defs>
      <path
        d="M0 515C260 565 540 580 850 550C1280 505 1620 370 1900 175V680H0Z"
        fill={`url(#${main})`}
      />
      <path
        d="M0 590C380 650 860 655 1230 560C1540 480 1740 390 1900 300V680H0Z"
        fill={`url(#${light})`}
        opacity="0.55"
      />
      <path
        d="M620 680C1120 660 1540 560 1900 430V680Z"
        fill={`url(#${light})`}
        opacity="0.8"
      />
      <path
        d="M0 532C270 582 560 597 870 565C1290 520 1630 390 1900 205"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.5"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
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

/** Three white cards sitting on the sweep along the bottom of a text slide. */
function CardDock() {
  const cards = useContent().hero.cards.slice(0, 3);

  return (
    <div className="relative">
      <ul className={`${BOX} relative grid grid-cols-3 gap-2 pb-11 md:gap-5`}>
        {cards.map((card) => {
          const Icon = CARD_ICONS[card.icon] ?? BoxIcon;
          return (
            <li key={card.title}>
              <Link
                href={card.href}
                className="group flex h-full flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center shadow-[0_20px_40px_-18px_rgba(11,32,54,0.55)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:ring-[#e8690f]/60 md:flex-row md:gap-4 md:p-5 md:text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#16395c] to-[#0b2036] text-[#ffb27a] md:h-14 md:w-14">
                  <Icon className="h-6 w-6 md:h-7 md:w-7" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-bold leading-tight text-[#0f2942] group-hover:text-[#c9510c] md:text-xl">
                    {card.title}
                  </span>
                  <span className="mt-0.5 hidden text-sm text-[#486581] md:block">{card.text}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Large headline with the logo on the right and the cards below. */
function TextSlide({ slide, id }: { slide: ContentMap["hero"]["slides"][number]; id: number }) {
  const COMPANY = useContent().company;
  return (
    <div className="relative flex h-full flex-col bg-white">
      <Swoosh id={id} />

      <div className={`${BOX} relative flex flex-1 flex-col`}>
        <div className="relative pb-8 pt-8 lg:pt-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#b04508] lg:text-lg">
            {slide.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(40px,6.2vw,88px)] font-extrabold leading-[1.05] tracking-tight text-black">
            {slide.title}
          </h2>
          <p className="mt-4 max-w-[720px] text-[clamp(18px,2.4vw,34px)] leading-snug text-black">
            {slide.text}
          </p>
          <Link
            href={slide.href}
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#c9510c] px-[clamp(28px,2.6vw,42px)] py-[clamp(10px,0.9vw,14px)] text-[clamp(17px,1.9vw,30px)] text-white transition-colors hover:bg-[#a84308]"
          >
            {slide.button}
          </Link>
        </div>

        {/* Phones show the logo under the text, wider screens at the top right. */}
        <div className="relative mb-8 flex flex-1 flex-col items-center justify-center leading-none md:absolute md:right-6 md:top-10 md:mb-0 md:flex-none">
          {slide.image ? (
            <Image
              src={slide.image}
              alt=""
              width={320}
              height={320}
              className="h-40 w-40 rounded-2xl object-cover shadow-lg md:h-32 md:w-32 lg:h-44 lg:w-44"
            />
          ) : (
            <>
              <Image
                src={COMPANY.logo}
                alt=""
                width={112}
                height={112}
                className="h-28 w-28 rounded-full object-cover md:h-20 md:w-20 lg:h-28 lg:w-28"
              />
              <span className="mt-3 text-3xl font-extrabold tracking-wide text-[#0f2942] md:text-2xl lg:text-3xl">
                {COMPANY.shortName}
              </span>
              <span className="mt-1.5 text-[13px] font-semibold tracking-[0.22em] text-[#486581] md:text-[11px] lg:text-[13px]">
                {COMPANY.subtitle}
              </span>
            </>
          )}
        </div>
      </div>

      <CardDock />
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
      <div className="grid min-h-[560px] lg:min-h-[580px]">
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
              className={`h-3 w-3 rounded-full border border-[#c9510c] ${
                index === active ? "bg-[#c9510c] ring-2 ring-white" : "bg-white"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
