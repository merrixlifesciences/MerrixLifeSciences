import React, { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { FIND_OUT_MORE, THERAPIES } from "@/data/site";
import {
  BoneIcon,
  BrainIcon,
  CellIcon,
  EyeIcon,
  FemaleIcon,
  HeartIcon,
  KidneysIcon,
  LungsIcon,
  PillsIcon,
  ShieldCheckIcon,
  SkinIcon,
  StomachIcon,
  UrinaryIcon,
} from "@/components/Icons";
import { HeroSlider } from "@/components/HeroSlider";
import { InsightsSection } from "@/components/InsightsSection";

function TherapyIcon({ name }: { name: (typeof THERAPIES)[number]["icon"] }) {
  const Icon = {
    brain: BrainIcon,
    heart: HeartIcon,
    stomach: StomachIcon,
    joint: BoneIcon,
    eye: EyeIcon,
    lungs: LungsIcon,
    female: FemaleIcon,
    urinary: UrinaryIcon,
    cell: CellIcon,
    skin: SkinIcon,
    shield: ShieldCheckIcon,
    kidneys: KidneysIcon,
    pills: PillsIcon,
  }[name];
  return <Icon className="h-9 w-9" />;
}

/** Short rays around a therapy icon. */
function Rays() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="4"
          x2="50"
          y2={i % 2 ? 11 : 16}
          transform={`rotate(${i * 15} 50 50)`}
        />
      ))}
    </svg>
  );
}

const BUTTON_SHAPE =
  "inline-flex items-center justify-center rounded px-6 py-3 text-base transition-colors";
const BUTTON = `${BUTTON_SHAPE} bg-[#c9510c] text-white hover:bg-[#a84308]`;
const BUTTON_OUTLINE = `${BUTTON_SHAPE} border border-[#c9510c] text-[#b04508] hover:bg-[#c9510c] hover:text-white`;
const HEADING = "text-2xl font-bold text-[#c9510c]";

/** Text on one side, picture on the other. */
function StorySection({
  title,
  text,
  href,
  cta,
  image,
  imageAlt,
  imagePosition = "object-center",
  outline = false,
  className,
}: {
  title: string;
  text: string;
  href: string;
  cta: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  outline?: boolean;
  className: string;
}) {
  return (
    <section className={`py-16 lg:py-24 ${className}`}>
      <div className="mx-auto grid max-w-[1188px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className={HEADING}>{title}</h2>
          <span className="mt-4 block h-px w-[70px] bg-[#c9510c]" />
          <p className="mt-6 text-base leading-relaxed text-[#222]">{text}</p>
          <Link
            href={href}
            className={`mt-7 ${outline ? BUTTON_OUTLINE : BUTTON}`}
          >
            {cta}
          </Link>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`object-cover ${imagePosition}`}
          />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      {/* 1. HERO BANNER */}
      <HeroSlider />

      {/* 2. COMPANY INTRO */}
      <section className="mt-6 bg-[#e6e8e9] pb-24 pt-16 text-center lg:mt-10">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <h2 className="sr-only">About {"Merrix Life Sciences"}</h2>
          <p className="text-base leading-relaxed text-[#111]">
            Merrix Life Sciences is a Delhi-based pharmaceutical company. We
            develop and supply pharmaceuticals, sterile injectables,
            nutraceuticals and healthcare products, with documented quality
            systems behind every batch.
          </p>
          <Link href="/about" className={`mt-5 ${BUTTON}`}>
            Know More
          </Link>
        </div>
      </section>

      {/* 3. PRESS RELEASE */}
      <InsightsSection />

      {/* 4. PURPOSE */}
      <StorySection
        title="Touching Lives Every Minute"
        text="Behind each medicine is a patient counting on it. That is why we pay close attention to how our products are formulated, packed, documented and delivered."
        href="/products"
        cta="Explore Products"
        image="/images/touching-lives.jpg"
        imageAlt="A grandmother being hugged by her granddaughter at home"
        className="bg-gradient-to-r from-[#f6c3a0] via-white to-[#fbdcc6]"
      />

      {/* 5. THERAPIES */}
      <section className="bg-[#e3e3e3] py-16 lg:py-24">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <h2 className={`text-center ${HEADING}`}>Therapies We Are Present In</h2>
          <ul className="mt-10 flex flex-wrap justify-center bg-white px-4 shadow-[0_2px_18px_rgba(0,0,0,0.3)]">
            {THERAPIES.map((therapy, index) => (
              <Fragment key={therapy.title}>
                {/* Rule between the two desktop rows of the grid. */}
                {index === 7 && (
                  <li aria-hidden="true" className="mx-6 hidden w-full border-t border-slate-200 lg:block" />
                )}
                <li className="w-1/2 sm:w-1/4 lg:w-[14.28%]">
                  <Link
                    href={therapy.href}
                    className="group relative flex h-full flex-col items-center gap-6 px-3 py-10 text-center transition-all hover:-my-2.5 hover:h-[calc(100%+1.25rem)] hover:bg-[#c9510c] hover:py-[3.125rem] focus-visible:bg-[#c9510c]"
                  >
                    <span className="relative flex h-20 w-20 items-center justify-center text-[#c9510c] group-hover:text-white group-focus-visible:text-white">
                      <Rays />
                      <span className="text-[#555] group-hover:text-white group-focus-visible:text-white">
                        <TherapyIcon name={therapy.icon} />
                      </span>
                    </span>
                    <span className="text-base leading-snug text-[#111] group-hover:font-semibold group-hover:text-white group-focus-visible:text-white">
                      {therapy.title}
                    </span>
                  </Link>
                </li>
              </Fragment>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. COMPANY STORY */}
      <StorySection
        title="The Merrix Story"
        text="From our corporate office in Okhla Phase-1, New Delhi, Merrix Life Sciences brings together formulation science, regulatory know-how and dependable supply to make quality medicines available."
        href="/about"
        cta="About Merrix"
        image="/images/story.jpg"
        imageAlt="A team discussing medicine packaging in an office"
        outline
        className="bg-white"
      />

      {/* 7. FIND OUT MORE */}
      <section className="bg-[#e6e8e9] py-16 lg:py-24">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <h2 className={HEADING}>Find Out More</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FIND_OUT_MORE.map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-xl bg-white p-2.5 pb-7 shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                    className={`object-cover ${card.imagePosition}`}
                  />
                </div>
                <h3 className="mt-5 text-xl text-[#c9510c]">
                  {card.title}
                </h3>
                <p className="mb-6 mt-3 text-base leading-relaxed text-[#111]">
                  {card.text}
                </p>
                <Link
                  href={card.href}
                  aria-label={`Read more about ${card.title}`}
                  className={`mt-auto self-center ${BUTTON}`}
                >
                  Read More
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
