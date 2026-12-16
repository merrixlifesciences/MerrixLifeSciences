import React, { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { getContent } from "@/lib/content/load";
import { TherapyIcon } from "@/components/TherapyIcons";
import { HeroSlider } from "@/components/HeroSlider";
import { InsightsSection } from "@/components/InsightsSection";
import { pageMeta } from "@/lib/content/seo";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, absoluteUrl } from "@/lib/site-url";
import { FIND_OUT_MORE } from "@/data/site";

export function generateMetadata() {
  return pageMeta("home");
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
  dark = false,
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
  /** White text, for a dark background. */
  dark?: boolean;
  className: string;
}) {
  return (
    <section className={`py-16 lg:py-24 ${className}`}>
      <div className="mx-auto grid max-w-[1188px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className={dark ? `${HEADING} text-white!` : HEADING}>{title}</h2>
          <span className="mt-4 block h-px w-[70px] bg-[#c9510c]" />
          <p className={`mt-6 text-base leading-relaxed ${dark ? "text-slate-200" : "text-[#222]"}`}>{text}</p>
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

/** How a card's photo is framed. Saving in the admin panel drops it, so it is matched back by photo. */
const positionOf = (card: { image: string; imagePosition?: string }) =>
  card.imagePosition ?? FIND_OUT_MORE.find((item) => item.image === card.image)?.imagePosition ?? "object-center";

export default async function HomePage() {
  const [{ items: THERAPIES }, { items: FIND_OUT_MORE }, intro, purpose, story, heads] = await Promise.all([
    getContent("therapies"),
    getContent("findOutMore"),
    getContent("homeIntro"),
    getContent("homePurpose"),
    getContent("homeStory"),
    getContent("homeHeadings"),
  ]);
  const company = await getContent("company");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: company.name,
          url: SITE_URL,
          logo: absoluteUrl(company.logo),
          email: company.email,
          telephone: company.phoneHref.replace("tel:", ""),
          address: { "@type": "PostalAddress", streetAddress: company.addressLine, addressCountry: "IN" },
        }}
      />
      {/* 1. HERO BANNER */}
      <HeroSlider />

      {/* 2. COMPANY INTRO */}
      <section className="mt-6 bg-[#e6e8e9] pb-24 pt-16 text-center lg:mt-10">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <h2 className="sr-only">About {"Merrix Life Sciences"}</h2>
          <p className="mx-auto max-w-[1000px] text-base leading-relaxed text-[#111]">
            {intro.text}
          </p>
          <Link href="/about" className={`mt-5 ${BUTTON}`}>
            {intro.button}
          </Link>
        </div>
      </section>

      {/* 3. PRESS RELEASE */}
      <InsightsSection />

      {/* 4. PURPOSE */}
      <StorySection
        title={purpose.title}
        text={purpose.text}
        href={purpose.href}
        cta={purpose.button}
        image={purpose.image}
        imageAlt={purpose.imageAlt}
        dark
        className="bg-gradient-to-br from-[#0a1d31] via-[#0f2942] to-[#1d4a73]"
      />

      {/* 5. THERAPIES */}
      <section className="bg-[#e3e3e3] py-16 lg:py-24">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <h2 className={`text-center ${HEADING}`}>{heads.therapies}</h2>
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
                    className="group relative flex h-full flex-col items-center gap-6 px-3 py-10 text-center transition-all hover:-my-2.5 hover:h-[calc(100%+1.25rem)] hover:bg-[#0f2942] hover:py-[3.125rem] focus-visible:bg-[#0f2942]"
                  >
                    <span className="relative flex h-20 w-20 items-center justify-center text-[#2f6f8f] group-hover:text-white group-focus-visible:text-white">
                      <Rays />
                      <span className="text-[#0f2942] group-hover:text-white group-focus-visible:text-white">
                        <TherapyIcon name={therapy.icon} className="h-9 w-9" />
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
        title={story.title}
        text={story.text}
        href={story.href}
        cta={story.button}
        image={story.image}
        imageAlt={story.imageAlt}
        outline
        className="bg-white"
      />

      {/* 7. FIND OUT MORE */}
      <section className="bg-[#e6e8e9] py-16 lg:py-24">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <h2 className={HEADING}>{heads.findOut}</h2>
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
                    className={`object-cover ${positionOf(card)}`}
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
                  {heads.readMore}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
