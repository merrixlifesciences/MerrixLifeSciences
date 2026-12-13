import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

// TODO: the client must confirm that each practice is followed before launch.
const PRACTICES = [
  {
    title: "Documented Processes",
    text: "Work follows written procedures, and records show what was done, when and by whom.",
    Icon: ClipboardCheckIcon,
  },
  {
    title: "Batch Traceability",
    text: "Each batch can be traced from raw material to dispatch.",
    Icon: BoxIcon,
  },
  {
    title: "Stability Studies",
    text: "Stability studies in line with ICH guidelines help us set shelf life and storage conditions.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Supplier Qualification",
    text: "Suppliers are assessed before we work with them, and reviewed while we do.",
    Icon: HandshakeIcon,
  },
  {
    title: "Learning from Deviations",
    text: "When something goes wrong, we find the cause, correct it and act to stop it happening again.",
    Icon: GearIcon,
  },
  {
    title: "Safe Supply",
    text: "Temperature-monitored packaging and handling protect medicines on the way.",
    Icon: TruckIcon,
  },
];

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";

export default function QualityPage() {
  return (
    <>
      <PhotoHero
        title="Quality"
        text="Quality is not something we compromise on. Read how we look after it."
        image="/images/quality-hero.jpg"
        imagePosition="object-[90%_top] lg:object-[right_top]"
      />

      <section className="bg-white py-16 text-center lg:py-20">
        <div className={CONTAINER}>
          <CentredHeading>Our Quality Vision</CentredHeading>
          <p className="mt-8 text-base leading-relaxed text-[#111]">
            We want quality to be part of how everyone at Merrix works, not a
            check at the end. We keep improving our quality system, train our
            people and encourage them to speak up. Safe, good-quality medicines
            are everyone’s responsibility.
          </p>
        </div>
      </section>

      {/* Picture with the text on a see-through panel. */}
      <section className="relative bg-[#f4efec] lg:min-h-[420px]">
        <div className="relative aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src="/images/quality-system.jpg"
            alt="Hands checking a tablet blister strip against a printed checklist"
            fill
            sizes="100vw"
            className="object-cover object-[left_55%]"
          />
        </div>
        <div className="relative flex items-center px-5 py-10 sm:px-10 lg:ml-auto lg:min-h-[420px] lg:w-2/5 lg:bg-white/90">
          <div>
            <h2 className="text-2xl font-bold text-[#c9510c]">
              Quality Management System
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#111]">
              Our documented quality system covers formulation development,
              technology transfer, batch release and supply. It is aligned with
              WHO, ISO, GMP and CDSCO guidelines, so that medicines stay
              consistent from one batch to the next.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f4efec] py-16 lg:py-20">
        <div className={CONTAINER}>
          <div className="text-center">
            <CentredHeading>Our Quality Practices</CentredHeading>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICES.map(({ title, text, Icon }) => (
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
            ))}
          </ul>

          <p className="mt-10 text-center text-lg text-[#111]">
            Noticed a problem with one of our medicines?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#b04508] underline underline-offset-2"
            >
              Report a quality complaint
            </Link>
          </p>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
