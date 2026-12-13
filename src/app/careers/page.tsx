import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

// TODO: the client must approve the promise and confirm the scam warning.
const PILLARS = [
  {
    first: "Learn",
    second: "Every Day",
    Icon: LightbulbIcon,
    lead: "Every role is a chance to learn something new.",
    text: "Work alongside people in formulation, quality, regulatory and commercial teams, ask questions freely and build skills that stay with you.",
  },
  {
    first: "Own",
    second: "Your Work",
    Icon: ClipboardCheckIcon,
    lead: "Take responsibility and see it through.",
    text: "Bring your ideas, make thoughtful decisions and know how your work reaches the patient at the other end.",
  },
  {
    first: "Grow",
    second: "Together",
    Icon: UsersIcon,
    lead: "No one does their best work alone.",
    text: "We aim for a team that supports one another, shares what it knows and treats everyone with respect.",
  },
];

const SCAM_WARNING =
  "Some people post fake job openings to collect money or personal information. Merrix Life Sciences does not ask any candidate to pay for an application, interview or job offer. Check openings on this page, and never send money or bank details to anyone offering you a job with us.";

const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";
const HEADING = "text-2xl font-bold text-[#c9510c]";

export default function CareersPage() {
  return (
    <>
      <ScamNotice text={SCAM_WARNING} />

      {/* 1. HERO */}
      <PhotoHero
        title="Our Employee Promise: Grow With Purpose"
        titleClassName="text-2xl sm:text-4xl"
        text="At Merrix, the work we do matters to someone’s health. We want you to learn, take charge and grow with us."
        image="/images/careers-hero.jpg"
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
          <h2 className={HEADING}>Grow With Purpose at Merrix</h2>
          <p className="mt-5 text-base leading-relaxed text-[#111]">
            We believe people do their best when they are trusted, heard and
            given room to learn. Whether you work on formulation, quality,
            regulatory affairs or business development, what you do helps
            medicines reach the people who need them.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#111]">
            Our employee promise rests on three pillars: Learn Every Day, Own
            Your Work and Grow Together.
          </p>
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
              src="/images/careers-culture.jpg"
              alt="Colleagues talking and laughing around a table"
              fill
              sizes="(max-width: 1024px) 100vw, 570px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className={HEADING}>Culture</h2>
            <p className="mt-5 text-base leading-relaxed text-[#111]">
              Our culture is built on mutual respect, empathy and doing what is
              right. We describe the way we work as Merrixology: Humility,
              Integrity, Passion and Innovation.
            </p>
            <Link
              href="/about#vision-values"
              className="mt-5 inline-block text-base text-[#b04508] underline underline-offset-2"
            >
              Read about Merrixology
            </Link>
          </div>
        </div>
      </section>

      {/* 5. VALUES */}
      <section className="relative overflow-hidden bg-slate-100">
        <Image
          src="/images/careers-values.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[85%_15%] lg:object-[right_15%]"
        />
        <div className="relative flex min-h-[340px] w-4/5 flex-col justify-center bg-white/80 px-5 py-8 sm:w-3/5 sm:px-[4.7vw] lg:min-h-[420px] lg:w-2/5 xl:w-1/2">
          <h2 className="text-2xl font-bold leading-snug text-[#c9510c]">
            At Merrix, we live our values of quality, consistency, innovation,
            trust and reliability.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111]">
            These values form the core of our culture and guide us towards our
            vision of being a trusted life sciences partner.
          </p>
        </div>
      </section>

      {/* 6. WORK WITH US */}
      <section id="openings" className="bg-[#f2f2f2] py-14">
        <div className={CONTAINER}>
          <h2 className={HEADING}>Work With Us</h2>
          <p className="mt-5 text-base leading-relaxed text-[#111]">
            We look for people who care about getting things right. You will
            find clear responsibilities, a variety of work to learn from and
            colleagues who are willing to teach.
          </p>

          <CareersClient />

          <h3 className="mt-10 text-base font-bold text-[#111]">
            Beware of Job Scams and Fake Job Advertisements
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#111]">
            {SCAM_WARNING}
          </p>
        </div>
      </section>
    </>
  );
}
