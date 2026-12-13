import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GLOBAL_STATS } from "@/data/site";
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

const HIGHLIGHTS = [
  { label: "4 Product Categories", Icon: BoxIcon },
  { label: "Built on Trust", Icon: HandshakeIcon },
  { label: "100% Batch Traceability", Icon: ShieldCheckIcon },
  { label: "Headquartered in New Delhi", Icon: MapPinIcon },
];

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";

export default function AboutPage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="flex flex-col lg:min-h-[clamp(540px,42vw,720px)]">
          <div className="px-5 pt-10 sm:px-[4.7vw] lg:pl-[8vw] lg:pt-[7vw]">
            <h1 className="relative z-10 text-[clamp(28px,3.3vw,62px)] font-extrabold uppercase leading-[1.1] tracking-tight text-black lg:max-w-[46vw]">
              <span className="block">Serving patients with medicines they can trust</span>
              <span className="mt-3 block text-[0.84em] leading-[1.18] text-[#c9510c]">
                <span className="block">With a promise of care,</span>
                <span className="block">every day.</span>
              </span>
            </h1>
          </div>

          <div className="relative mt-4 aspect-[5/4] w-full lg:absolute lg:right-[3vw] lg:top-3 lg:mt-0 lg:w-[48vw] lg:max-w-[860px]">
            <Image
              src="/images/about-globe.png"
              alt="People standing together in the shape of a globe"
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              loading="eager"
              fetchPriority="high"
              className="object-contain"
            />
          </div>

          <dl className="relative z-10 mb-10 mt-4 flex flex-col gap-3 self-start rounded-r-full bg-[#c9510c] py-4 pl-5 pr-14 text-white sm:flex-row sm:gap-[4vw] sm:pl-[4.7vw] lg:mt-auto lg:py-3 lg:pl-[8vw] lg:pr-[6vw]">
            {GLOBAL_STATS.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <RayBadge className="h-14 w-14 lg:h-[4.2vw] lg:max-h-[72px] lg:w-[4.2vw] lg:max-w-[72px]">
                  {stat.icon === "pin" ? (
                    <MapPinIcon className="h-6 w-6" />
                  ) : (
                    <BoxIcon className="h-6 w-6" />
                  )}
                </RayBadge>
                <div className="flex flex-col-reverse font-extrabold uppercase leading-tight">
                  <dt className="text-[clamp(13px,1.2vw,22px)]">{stat.label}</dt>
                  <dd className="text-[clamp(20px,1.9vw,34px)]">{stat.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section className="bg-[#e6e8e9] py-16 text-center lg:py-20">
        <div className={CONTAINER}>
          <CentredHeading>About Us</CentredHeading>
          <p className="mt-8 text-base leading-relaxed text-[#111]">
            Merrix Life Sciences is a pharmaceutical company based in Okhla
            Phase-1, New Delhi. Our portfolio covers pharmaceuticals, sterile
            injectables, nutraceuticals and healthcare products. We work with
            healthcare providers and distribution partners in India and abroad,
            with documented quality systems aligned to WHO, ISO, GMP and CDSCO
            guidelines.
          </p>

          <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {HIGHLIGHTS.map(({ label, Icon }) => (
              <li key={label} className="flex flex-col items-center gap-7">
                <RayBadge className="h-20 w-20" rayClassName="text-[#c9510c]">
                  <Icon className="h-8 w-8 text-[#666]" />
                </RayBadge>
                <span className="max-w-[220px] text-lg leading-snug text-[#b04508]">
                  {label}
                </span>
              </li>
            ))}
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
          <CentredHeading>Our Code of Conduct</CentredHeading>
          <p className="mt-8 text-base leading-relaxed text-[#111]">
            Our Code of Conduct guides the way we work every day. It asks
            everyone at Merrix to put patient safety first, follow the law and
            our quality systems, keep honest records, treat people with respect
            and raise concerns without fear. We expect the same of the partners
            who work with us.
          </p>
          {/* TODO: link the Code of Conduct PDF once the client provides it. */}
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center rounded bg-[#c9510c] px-6 py-3 text-base text-white transition-colors hover:bg-[#a84308]"
          >
            Request our Code of Conduct
          </Link>
        </div>
      </section>
    </>
  );
}
