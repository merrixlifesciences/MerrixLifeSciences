import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content/load";
import { CentredHeading } from "@/components/CentredHeading";
import { PartnerBadges } from "@/components/PartnerBadges";
import { PhotoHero } from "@/components/PhotoHero";
import {
  BoxIcon,
  ClipboardCheckIcon,
  GearIcon,
  HandshakeIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Quality",
  description:
    "How Merrix Life Sciences looks after quality: documented processes, batch traceability, stability studies and safe supply.",
};

// Icons stay fixed, in this order, beside the practice cards.
const PRACTICE_ICONS = [ClipboardCheckIcon, BoxIcon, ShieldCheckIcon, HandshakeIcon, GearIcon, TruckIcon];

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";

export default async function QualityPage() {
  const [hero, vision, system, practices] = await Promise.all([
    getContent("qualityHero"),
    getContent("qualityVision"),
    getContent("qualitySystem"),
    getContent("qualityPractices"),
  ]);
  return (
    <>
      <PhotoHero
        title={hero.title}
        text={hero.text}
        image={hero.image}
        imagePosition="object-[90%_top] lg:object-[right_top]"
      />

      <section className="bg-white py-16 text-center lg:py-20">
        <div className={CONTAINER}>
          <CentredHeading>{vision.title}</CentredHeading>
          <p className="mt-8 text-base leading-relaxed text-[#111]">{vision.text}</p>
        </div>
      </section>

      {/* Picture with the text on a see-through panel. */}
      <section className="relative bg-[#f4efec] lg:min-h-[420px]">
        <div className="relative aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src={system.image}
            alt={system.imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-[left_55%]"
          />
        </div>
        <div className="relative flex items-center px-5 py-10 sm:px-10 lg:ml-auto lg:min-h-[420px] lg:w-2/5 lg:bg-white/90">
          <div>
            <h2 className="text-2xl font-bold text-[#c9510c]">
              {system.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#111]">{system.text}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f4efec] py-16 lg:py-20">
        <div className={CONTAINER}>
          <div className="text-center">
            <CentredHeading>{practices.title}</CentredHeading>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {practices.items.map(({ title, text }, index) => {
              const Icon = PRACTICE_ICONS[index % PRACTICE_ICONS.length];
              return (
              <li key={title} className="bg-white px-6 py-8 text-center">
                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#c9510c] text-[#c9510c]">
                  <Icon className="h-9 w-9" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#0f2942]">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#111]">
                  {text}
                </p>
              </li>
              );
            })}
          </ul>

          <p className="mt-10 text-center text-lg text-[#111]">
            {practices.complaintText}{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#b04508] underline underline-offset-2"
            >
              {practices.complaintLink}
            </Link>
          </p>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
