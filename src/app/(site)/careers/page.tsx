import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content/load";
import { CareersClient } from "@/components/CareersClient";
import { PhotoHero } from "@/components/PhotoHero";
import { ScamNotice } from "@/components/ScamNotice";
import {
  ClipboardCheckIcon,
  LightbulbIcon,
  UsersIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work at Merrix Life Sciences in New Delhi: our employee promise, culture and current openings.",
};

// Icons stay fixed, in this order, beside the three pillars.
const PILLAR_ICONS = [LightbulbIcon, ClipboardCheckIcon, UsersIcon];

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";
const HEADING = "text-2xl font-bold text-[#c9510c]";

export default async function CareersPage() {
  const [hero, promise, pillars, culture, values, work] = await Promise.all([
    getContent("careersHero"),
    getContent("careersPromise"),
    getContent("careersPillars"),
    getContent("careersCulture"),
    getContent("careersValues"),
    getContent("careersWork"),
  ]);
  const PILLARS = pillars.items.map((p, i) => ({ ...p, Icon: PILLAR_ICONS[i % PILLAR_ICONS.length] }));
  return (
    <>
      <ScamNotice text={work.scamWarning} />

      {/* 1. HERO */}
      <PhotoHero
        title={hero.title}
        titleClassName="text-2xl sm:text-4xl"
        text={hero.text}
        image={hero.image}
        imagePosition="object-[85%_top]"
        aside={
          <ul className="space-y-5 rounded-xl bg-white/90 px-8 py-7">
            {PILLARS.map(({ first, second, Icon }) => (
              <li key={first} className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c9510c] text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="text-xl leading-tight text-[#111]">
                  {first}
                  <span className="block font-bold text-[#c9510c]">
                    {second}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        }
      />

      {/* 2. PROMISE */}
      <section className="bg-white py-14">
        <div className={CONTAINER}>
          <h2 className={HEADING}>{promise.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-[#111]">{promise.text1}</p>
          <p className="mt-4 text-base leading-relaxed text-[#111]">{promise.text2}</p>
        </div>
      </section>

      {/* 3. PILLARS */}
      <section className="bg-[#f2f2f2] py-14">
        <ul className={`${CONTAINER} grid grid-cols-1 gap-8 md:grid-cols-3`}>
          {PILLARS.map(({ first, second, Icon, lead, text }) => (
            <li key={first} className="bg-white px-5 py-8">
              <h3 className="flex items-center justify-center gap-3 text-xl leading-tight text-[#111]">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fdeee3] text-[#c9510c]">
                  <Icon className="h-7 w-7" />
                </span>
                <span>
                  {first}
                  <span className="block font-bold text-[#c9510c]">
                    {second}
                  </span>
                </span>
              </h3>
              <p className="mt-6 text-base font-bold leading-relaxed text-[#111]">
                {lead}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#222]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. CULTURE */}
      <section className="bg-white py-14">
        <div className={`${CONTAINER} grid grid-cols-1 items-center gap-10 lg:grid-cols-2`}>
          <div className="relative aspect-[4/3] overflow-hidden rounded bg-slate-100">
            <Image
              src={culture.image}
              alt={culture.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 570px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className={HEADING}>{culture.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-[#111]">{culture.text}</p>
            <Link
              href="/about#vision-values"
              className="mt-5 inline-block text-base text-[#b04508] underline underline-offset-2"
            >
              {culture.button}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. VALUES */}
      <section className="relative overflow-hidden bg-slate-100">
        <Image
          src={values.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[85%_15%] lg:object-[right_15%]"
        />
        <div className="relative flex min-h-[340px] w-4/5 flex-col justify-center bg-white/80 px-5 py-8 sm:w-3/5 sm:px-[4.7vw] lg:min-h-[420px] lg:w-2/5 xl:w-1/2">
          <h2 className="text-2xl font-bold leading-snug text-[#c9510c]">
            {values.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111]">
            {values.text}
          </p>
        </div>
      </section>

      {/* 6. WORK WITH US */}
      <section id="openings" className="bg-[#f2f2f2] py-14">
        <div className={CONTAINER}>
          <h2 className={HEADING}>{work.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-[#111]">{work.text}</p>
          <CareersClient />

          <h3 className="mt-10 text-base font-bold text-[#111]">
            {work.scamTitle}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#111]">
            {work.scamWarning}
          </p>
        </div>
      </section>
    </>
  );
}
