import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { PartnerBadges } from "@/components/PartnerBadges";
import { ContactHero } from "@/components/ContactHero";
import { ClipboardCheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${COMPANY.name} at ${COMPANY.addressLine} or call ${COMPANY.phone}.`,
};

const mailto = (subject: string, body = "") =>
  `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/* These open the visitor's own email app, so a report reaches a real inbox. */
const ADVERSE_EVENT_MAIL = mailto(
  "Adverse Event Report",
  [
    "Medicine name:",
    "Batch number:",
    "What happened:",
    "When it started:",
    "Patient age and sex:",
    "Your name and phone number:",
  ].join("\n\n")
);

const QUALITY_COMPLAINT_MAIL = mailto(
  "Product Quality Complaint",
  [
    "Medicine name:",
    "Batch number:",
    "Expiry date:",
    "Where it was bought:",
    "What is wrong:",
    "Your name and phone number:",
  ].join("\n\n")
);

function ShieldPillIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6z" />
      <rect x="7.6" y="9.4" width="8.8" height="4.6" rx="2.3" transform="rotate(-45 12 11.7)" />
      <path d="M10.4 10.1l3.2 3.2" />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19c0 1.5-2 2.5-5 2.5" />
    </svg>
  );
}

const REPORTS = [
  {
    label: "Adverse Event Reporting",
    href: ADVERSE_EVENT_MAIL,
    text: "Email us about any side effect or unwanted experience linked to the use of our medicines. In an emergency, contact a doctor first.",
    Icon: ShieldPillIcon,
    card: "from-[#fffaf6] to-[#fdeedf]",
    iconBox: "bg-[#fde8d6] text-[#c9510c]",
    title: "text-[#b04508]",
    wave: "text-[#f9b877]",
  },
  {
    label: "Product Quality Complaint Reporting",
    href: QUALITY_COMPLAINT_MAIL,
    text: "Email us about any complaint regarding the quality or packaging of our medicines.",
    Icon: ClipboardCheckIcon,
    card: "from-[#f8fbff] to-[#e6f1fb]",
    iconBox: "bg-[#dcebf8] text-[#1c5a8a]",
    title: "text-[#0f2942]",
    wave: "text-[#9cc9ea]",
  },
];

const BLOCK_HEADING = "text-lg font-bold uppercase text-[#b04508]";
const TEXT_LINK = "text-[#b04508] underline-offset-2 hover:underline";
const CONTAINER = "mx-auto max-w-[1188px] px-4 sm:px-6";

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/91${COMPANY.phone}?text=${encodeURIComponent(
    "Hello Merrix Life Sciences, I would like to connect with your team."
  )}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "DLF Prime Tower Okhla Phase 1 New Delhi 110020"
  )}`;

  return (
    <>
      {/* 1. HERO */}
      <ContactHero />

      {/* 2. REPORTING */}
      <section className="bg-white pt-10 lg:pt-12">
        <div className={`${CONTAINER} grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8`}>
          {REPORTS.map(({ Icon, ...report }) => (
            <a
              key={report.label}
              href={report.href}
              className={`group relative flex items-center gap-5 overflow-hidden rounded-2xl border-4 border-white bg-linear-to-br p-6 shadow-[0_16px_40px_-18px_rgba(15,41,66,0.3)] transition-transform hover:-translate-y-1 ${report.card}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 160 60"
                preserveAspectRatio="none"
                className={`absolute bottom-0 right-0 h-14 w-40 ${report.wave}`}
              >
                <path
                  d="M0 60C50 58 65 30 100 30s35-10 60-30v60z"
                  fill="currentColor"
                  opacity="0.45"
                />
                <path
                  d="M40 60c40-4 55-22 80-22s25-6 40-14v36z"
                  fill="currentColor"
                  opacity="0.6"
                />
              </svg>
              <span
                className={`hidden h-24 w-24 shrink-0 items-center justify-center rounded-2xl sm:flex ${report.iconBox}`}
              >
                <Icon className="h-12 w-12" />
              </span>
              <span className="relative min-w-0 flex-1 sm:border-l sm:border-slate-300 sm:pl-5">
                <span className={`block text-xl font-bold ${report.title}`}>
                  {report.label}
                </span>
                <span className="mt-2 block text-sm text-[#243b53]">
                  {report.text}
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className={`${CONTAINER} mt-10 flex items-center justify-center gap-5`}>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-linear-to-l from-[#c9510c]/60 to-transparent md:block" />
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#fff1e6] text-[#c9510c]">
            <HeadsetIcon className="h-8 w-8" />
          </span>
          <p className="max-w-xl text-base text-[#0f2942]">
            For queries related to products, supply, regulatory support and
            distribution, our team will be happy to assist you.
          </p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-linear-to-r from-[#c9510c]/60 to-transparent md:block" />
        </div>
      </section>

      {/* 3. MESSAGE FORM */}
      <section id="contact-form" className="bg-white pb-16 pt-10">
        <div className={CONTAINER}>
          <Suspense
            fallback={
              <p className="text-base text-[#486581]">
                Loading contact form...
              </p>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </section>

      {/* 4. ADDRESSES AND OTHER CONTACTS */}
      <section className="border-t-4 border-[#fff5ee] bg-white py-14">
        <div className={`${CONTAINER} grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3`}>
          <div>
            <h2 className={BLOCK_HEADING}>Corporate Office</h2>
            <address className="mt-3 space-y-1.5 text-base not-italic leading-relaxed text-[#111]">
              <p className="font-bold">{COMPANY.name}</p>
              {COMPANY.addressFormatted.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>
                Tel:{" "}
                <a href={COMPANY.phoneHref} className={TEXT_LINK}>
                  {COMPANY.phone}
                </a>
              </p>
              <p>
                Email:{" "}
                <a href={`mailto:${COMPANY.email}`} className={`break-all ${TEXT_LINK}`}>
                  {COMPANY.email}
                </a>
              </p>
              <p>Mon – Sat, 9:30 AM – 6:30 PM</p>
              <p className="flex gap-4 pt-1">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                  View on map
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                  Chat on WhatsApp
                </a>
              </p>
            </address>
          </div>

          <div className="space-y-7 text-base leading-relaxed text-[#111]">
            <div>
              <h2 className={BLOCK_HEADING}>Business Development</h2>
              <p className="mt-2">
                Please{" "}
                <a href={mailto("Partnership Enquiry")} className={TEXT_LINK}>
                  click here
                </a>{" "}
                to partner with Merrix.
              </p>
            </div>
            <div>
              <h2 className={BLOCK_HEADING}>Careers</h2>
              <p className="mt-2">
                Please{" "}
                <Link href="/careers" className={TEXT_LINK}>
                  click here
                </Link>{" "}
                to see current openings.
              </p>
            </div>
            <div>
              <h2 className={BLOCK_HEADING}>Adverse Event Reporting</h2>
              <p className="mt-2">
                Please{" "}
                <a href={ADVERSE_EVENT_MAIL} className={TEXT_LINK}>
                  click here
                </a>{" "}
                to email a report.
              </p>
            </div>
            <div>
              <h2 className={BLOCK_HEADING}>Product Quality Complaint</h2>
              <p className="mt-2">
                Please{" "}
                <a href={QUALITY_COMPLAINT_MAIL} className={TEXT_LINK}>
                  click here
                </a>{" "}
                to email a complaint.
              </p>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 md:col-span-2 lg:col-span-1 lg:self-start">
            <Image
              src="/images/story.jpg"
              alt="A team discussing medicine packaging in an office"
              fill
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
