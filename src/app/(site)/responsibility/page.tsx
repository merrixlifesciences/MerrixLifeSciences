import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content/load";
import { CentredHeading } from "@/components/CentredHeading";
import {
  HeartIcon,
  PillsIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Responsibility",
  description:
    "Merrix Life Sciences' commitments on patient safety, people, the environment and fair business.",
};

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15Z" />
      <path d="M4 21c3-6 7-9 11-11" />
    </svg>
  );
}

/* Positions of the icons along the arc, left to right. */
const ARC = [
  { Icon: LeafIcon, place: "left-[4%] bottom-0" },
  { Icon: PillsIcon, place: "left-[19%] bottom-[48%]" },
  { Icon: ShieldCheckIcon, place: "left-1/2 bottom-[70%] -translate-x-1/2" },
  { Icon: HeartIcon, place: "right-[19%] bottom-[48%]" },
  { Icon: UsersIcon, place: "right-[4%] bottom-0" },
];

// Icons and colours stay fixed, in this order, beside the three commitments.
const PILLAR_STYLES = [
  { Icon: LeafIcon, color: "bg-[#3f8a4a]", text: "#2f6b39" },
  { Icon: HeartIcon, color: "bg-[#2f6f8f]", text: "#265b76" },
  { Icon: ShieldCheckIcon, color: "bg-[#7a4a86]", text: "#643a6f" },
];

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";

export default async function ResponsibilityPage() {
  const [hero, statement, pillars, safety] = await Promise.all([
    getContent("respHero"),
    getContent("respStatement"),
    getContent("respPillars"),
    getContent("respSafety"),
  ]);
  return (
    <>
      {/* 1. HERO: title, an arc of icons and the crowd heart below it. */}
      <section className="overflow-hidden bg-gradient-to-b from-[#f9e5d6] to-white pt-14 text-center">
        <div className={CONTAINER}>
          <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-tight text-[#c9510c] sm:text-4xl">
            {hero.title}
          </h1>
          <p className="mt-4 text-lg text-[#111]">{hero.subtitle}</p>

          <div className="relative mx-auto mt-10 h-[200px] max-w-[900px] sm:h-[400px]">
            <svg
              aria-hidden="true"
              className="absolute inset-x-[7%] bottom-6 h-[78%] w-[86%] text-[#e8661a]"
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
            >
              <path d="M0 50C0 -14 100 -14 100 50" vectorEffect="non-scaling-stroke" />
            </svg>
            {ARC.map(({ Icon, place }) => (
              <span
                key={place}
                className={`absolute flex h-11 w-11 items-center justify-center rounded-full border border-[#c9510c] bg-white text-[#c9510c] sm:h-16 sm:w-16 ${place}`}
              >
                <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
              </span>
            ))}
            <div className="absolute inset-x-[15%] bottom-0 h-[72%]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                sizes="(max-width: 639px) 70vw, 360px"
                loading="eager"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATEMENT */}
      <section className="bg-white py-14">
        <p className="mx-auto max-w-[880px] px-4 text-center text-xl leading-relaxed text-[#333] sm:text-2xl">
          {statement.text}
        </p>
      </section>

      {/* 3. PILLARS */}
      <section className="bg-gradient-to-r from-[#fff5ee] to-[#eef4f8] py-16 lg:py-20">
        <div className={CONTAINER}>
          <h2 className="sr-only">Our commitments</h2>
          <ul className="grid grid-cols-1 gap-x-7 gap-y-14 md:grid-cols-3">
            {pillars.items.map(({ title, aims }, index) => {
              const { Icon, color, text } = PILLAR_STYLES[index % PILLAR_STYLES.length];
              return (
              <li
                key={title}
                className="rounded-2xl bg-white px-6 pb-8 text-center shadow-[0_8px_24px_rgba(0,0,0,0.1)]"
              >
                <span
                  className={`mx-auto -mt-9 flex h-[72px] w-[72px] items-center justify-center rounded-full text-white ${color}`}
                >
                  <Icon className="h-8 w-8" />
                </span>
                <h3 className="mt-5 text-xl font-bold" style={{ color: text }}>
                  {title}
                </h3>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#111]">
                  {aims.map((aim) => (
                    <li key={aim}>{aim}</li>
                  ))}
                </ul>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. PATIENT SAFETY */}
      <section className="bg-[#e6e8e9] py-16 text-center">
        <div className={CONTAINER}>
          <CentredHeading>{safety.title}</CentredHeading>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-[#111]">
            {safety.text}
          </p>
          <Link
            href={safety.href}
            className="mt-7 inline-flex items-center justify-center rounded bg-[#c9510c] px-6 py-3 text-base text-white transition-colors hover:bg-[#a84308]"
          >
            {safety.button}
          </Link>
        </div>
      </section>
    </>
  );
}
