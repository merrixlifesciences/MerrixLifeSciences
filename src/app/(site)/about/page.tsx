import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content/load";
import { AboutJourney } from "@/components/AboutJourney";
import { AboutTabs } from "@/components/AboutTabs";
import { CentredHeading } from "@/components/CentredHeading";
import { RayBadge } from "@/components/RayBadge";
import {
  BoxIcon,
  HandshakeIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Merrix Life Sciences, a pharmaceutical company in Okhla Phase-1, New Delhi: our vision, values, portfolio and code of conduct.",
};

// Icons stay fixed, in this order, beside the four highlight labels.
const HIGHLIGHT_ICONS = [BoxIcon, HandshakeIcon, ShieldCheckIcon, MapPinIcon];

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";

export default async function AboutPage() {
  const [{ stats: GLOBAL_STATS }, hero, intro, conduct] = await Promise.all([
    getContent("hero"),
    getContent("aboutHero"),
    getContent("aboutIntro"),
    getContent("aboutConduct"),
  ]);
  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="flex flex-col lg:min-h-[clamp(540px,42vw,720px)]">
          <div className="px-5 pt-10 sm:px-[4.7vw] lg:pl-[8vw] lg:pt-[7vw]">
            <h1 className="relative z-10 text-[clamp(28px,3.3vw,62px)] font-extrabold uppercase leading-[1.1] tracking-tight text-black lg:max-w-[46vw]">
              <span className="block">{hero.title}</span>
              <span className="mt-3 block text-[0.84em] leading-[1.18] text-[#c9510c]">
                <span className="block">{hero.goldLine1}</span>
                <span className="block">{hero.goldLine2}</span>
              </span>
            </h1>
          </div>

          <div className="relative mt-4 aspect-[5/4] w-full lg:absolute lg:bottom-0 lg:right-[3vw] lg:mt-0 lg:w-[48vw] lg:max-w-[860px]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              loading="eager"
              fetchPriority="high"
              className="object-contain"
            />
          </div>

          <dl className="relative z-10 mx-5 mb-10 -mt-6 grid grid-cols-2 gap-3 sm:mx-[4.7vw] sm:flex sm:gap-5 sm:self-start lg:ml-[8vw] lg:mr-0 lg:mt-auto">
            {GLOBAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex min-w-0 flex-col items-start gap-3 rounded-2xl border border-slate-200 border-b-4 border-b-[#c9510c] bg-white p-4 shadow-[0_22px_44px_-24px_rgba(15,41,66,0.45)] transition hover:-translate-y-1 sm:flex-row sm:items-center sm:gap-4 sm:py-5 sm:pl-5 sm:pr-9"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16395c] to-[#0b2036] text-[#ffb27a] lg:h-16 lg:w-16">
                  {stat.icon === "pin" ? (
                    <MapPinIcon className="h-6 w-6 lg:h-7 lg:w-7" />
                  ) : (
                    <BoxIcon className="h-6 w-6 lg:h-7 lg:w-7" />
                  )}
                </span>
                <div className="flex min-w-0 flex-col-reverse leading-tight">
                  <dt className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#486581] lg:text-sm">
                    {stat.label}
                  </dt>
                  <dd className="text-[clamp(20px,2.2vw,38px)] font-extrabold uppercase text-[#0f2942]">{stat.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section className="bg-[#e6e8e9] py-16 text-center lg:py-20">
        <div className={CONTAINER}>
          <CentredHeading>{intro.title}</CentredHeading>
          <p className="mt-8 text-base leading-relaxed text-[#111]">{intro.text}</p>

          <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {intro.highlights.map((label, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
              return (
              <li key={label} className="flex flex-col items-center gap-7">
                <RayBadge className="h-20 w-20" rayClassName="text-[#c9510c]">
                  <Icon className="h-8 w-8 text-[#666]" />
                </RayBadge>
                <span className="max-w-[220px] text-lg leading-snug text-[#b04508]">
                  {label}
                </span>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. VISION, MERRIXOLOGY, VALUES */}
      <section id="vision-values" className="bg-white py-16 lg:py-20">
        <div className={CONTAINER}>
          <h2 className="sr-only">Vision and values</h2>
          <AboutTabs />
        </div>
      </section>

      {/* 4. PORTFOLIO, INNOVATION, FOOTPRINT */}
      <section className="bg-[#f9e5d6] py-16 lg:py-24">
        <div className={CONTAINER}>
          <h2 className="sr-only">Portfolio, innovation and footprint</h2>
          <AboutJourney />
        </div>
      </section>

      {/* 5. CODE OF CONDUCT */}
      <section className="bg-[#e6e8e9] py-16 text-center lg:py-20">
        <div className={CONTAINER}>
          <CentredHeading>{conduct.title}</CentredHeading>
          <p className="mt-8 text-base leading-relaxed text-[#111]">{conduct.text}</p>
          {/* TODO: link the Code of Conduct PDF once the client provides it. */}
          <Link
            href={conduct.href}
            className="mt-7 inline-flex items-center justify-center rounded bg-[#c9510c] px-6 py-3 text-base text-white transition-colors hover:bg-[#a84308]"
          >
            {conduct.button}
          </Link>
        </div>
      </section>
    </>
  );
}
