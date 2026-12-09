import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { CareersClient } from "@/components/CareersClient";
import { PartnerBadges } from "@/components/PartnerBadges";
import {
  FlaskIcon,
  GlobeIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore pharmaceutical R&D, quality assurance, regulatory affairs, and commercial career opportunities at Merrix Life Sciences in New Delhi.",
};

const CULTURE_PERKS = [
  {
    title: "Science-First Culture",
    text: "Work directly on formulation challenges, stability studies, and validated analytical testing workflows.",
    icon: "flask" as const,
  },
  {
    title: "Expert Mentorship",
    text: "Collaborate with senior QA, regulatory affairs, and pharmaceutical development specialists.",
    icon: "users" as const,
  },
  {
    title: "Global Quality Exposure",
    text: "Build expertise across WHO-GMP, ISO 9001, GLP, and CDSCO international regulatory standards.",
    icon: "shield" as const,
  },
  {
    title: "60+ Country Impact",
    text: "Contribute to trusted formulations and diagnostics reaching institutional partners worldwide.",
    icon: "globe" as const,
  },
];

function PerkIcon({
  name,
}: {
  name: "flask" | "users" | "shield" | "globe";
}) {
  switch (name) {
    case "flask":
      return <FlaskIcon className="h-6 w-6" />;
    case "users":
      return <UsersIcon className="h-6 w-6" />;
    case "shield":
      return <ShieldCheckIcon className="h-6 w-6" />;
    case "globe":
      return <GlobeIcon className="h-6 w-6" />;
  }
}

export default function CareersPage() {
  return (
    <>
      <PageBanner
        eyebrow="Join Merrix Life Sciences"
        title="Build a Purpose-Driven Career in Life Sciences"
        description="Work alongside experienced formulation scientists, analytical chemists, and quality leaders at our Okhla Phase-1, New Delhi headquarters."
        breadcrumb="Careers"
        backgroundImage="/images/insight-partnership.jpg"
      />

      {/* Life at Merrix Section */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>Why Merrix</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2942]">
                Where Scientific Rigor Meets Purposeful Growth
              </h2>
              <p className="text-[16.5px] leading-relaxed text-[#486581]">
                At Merrix Life Sciences, every team member plays a direct role in
                maintaining pharmaceutical safety, analytical accuracy, and
                reliable healthcare access across domestic and export markets.
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  "Structured QA & technical upskilling programs",
                  "Modern Okhla Phase-1 New Delhi corporate & lab hub",
                  "Cross-functional collaboration across R&D and Regulatory",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm font-semibold text-[#0f2942]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
                      <svg
                        className="h-3 w-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
              {CULTURE_PERKS.map((perk) => (
                <div
                  key={perk.title}
                  className="group rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-4 sm:p-5 merrix-card-shadow transition-all hover:-translate-y-0.5"
                >
                  <div className="merrix-3d-icon flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                    <PerkIcon name={perk.icon} />
                  </div>
                  <h3 className="mt-3 sm:mt-3.5 text-sm sm:text-base font-extrabold leading-snug text-[#0f2942]">
                    {perk.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#486581]">
                    {perk.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CareersClient />
      <PartnerBadges />
    </>
  );
}
