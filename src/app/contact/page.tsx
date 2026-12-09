import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { COMPANY } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";
import { PartnerBadges } from "@/components/PartnerBadges";
import { MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${COMPANY.name} at ${COMPANY.addressLine} or call ${COMPANY.phone}.`,
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/91${COMPANY.phone}?text=${encodeURIComponent(
    "Hello Merrix Life Sciences, I would like to connect with your team."
  )}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "DLF Prime Tower Okhla Phase 1 New Delhi 110020"
  )}`;

  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Connect With Merrix Life Sciences"
        description="Reach our New Delhi corporate office for product inquiries, contract testing requests, regulatory consulting, or distribution partnerships."
        breadcrumb="Contact"
        backgroundImage="/images/hero-scientist.jpg"
      />

      {/* Quick Contact Channels */}
      <section className="border-b border-teal-900/10 bg-[#f3fbfb] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            <a
              href={COMPANY.phoneHref}
              className="group flex flex-col sm:flex-row items-start gap-3 sm:gap-4 rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-3.5 sm:p-5 merrix-card-shadow transition-all hover:-translate-y-0.5"
            >
              <span className="merrix-3d-icon flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                  Call Desk
                </p>
                <p className="mt-1 text-sm sm:text-lg font-extrabold text-[#0f2942]">
                  {COMPANY.phone}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#627d98]">
                  Mon – Sat, 9:30 AM – 6:30 PM
                </p>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY.email}`}
              className="group flex flex-col sm:flex-row items-start gap-3 sm:gap-4 rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-3.5 sm:p-5 merrix-card-shadow transition-all hover:-translate-y-0.5"
            >
              <span className="merrix-3d-icon flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                <MailIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0 w-full">
                <p className="text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                  Email Inquiries
                </p>
                <p className="mt-1 truncate text-sm sm:text-[18px] font-extrabold text-[#0f2942]">
                  {COMPANY.email}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#627d98]">
                  Product, Testing &amp; Dossier
                </p>
              </div>
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group col-span-2 md:col-span-1 flex items-start gap-3.5 sm:gap-4 rounded-2xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-4 sm:p-5 merrix-card-shadow transition-all hover:-translate-y-0.5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d9b8c] transition-colors group-hover:bg-[#0d9b8c] group-hover:text-white">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                  Visit New Delhi HQ
                </p>
                <p className="mt-1 text-base font-extrabold text-[#0f2942]">
                  DLF Prime Tower, Okhla Phase-1
                </p>
                <p className="mt-0.5 text-xs text-[#627d98]">
                  DPT 808B, F 79 &amp; 80, New Delhi - 110020
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Main Contact Split */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Office Info & Building Image */}
            <div className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-teal-900/10 bg-gradient-to-br from-[#073a3e] to-[#0a5c56] text-white merrix-soft-shadow">
                <div className="relative aspect-[954/1024] w-full">
                  <Image
                    src="/images/merrix-building.jpg"
                    alt="Merrix Life Sciences Office at DLF Prime Tower"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#0f2942] shadow-sm backdrop-blur-xs">
                    <span className="h-2 w-2 rounded-full bg-[#0d9b8c]" />
                    <span>Corporate Office</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
                      Headquarters
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold">
                      {COMPANY.name}
                    </h2>
                  </div>

                  <div className="space-y-3 text-sm text-teal-50">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-300">
                        <MapPinIcon className="h-4 w-4" />
                      </span>
                      <div className="leading-relaxed">
                        {COMPANY.addressLine}
                      </div>
                    </div>

                    <a
                      href={COMPANY.phoneHref}
                      className="flex items-center gap-3 hover:text-white transition-colors"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-300">
                        <PhoneIcon className="h-4 w-4" />
                      </span>
                      <span className="font-semibold">{COMPANY.phone}</span>
                    </a>

                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="flex items-center gap-3 hover:text-white transition-colors"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-300">
                        <MailIcon className="h-4 w-4" />
                      </span>
                      <span>{COMPANY.email}</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2 border-t border-white/10">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="merrix-3d-btn inline-flex items-center justify-center rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1ebe5d]"
                    >
                      Chat on WhatsApp
                    </a>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
              </div>

              {/* Assurance Box */}
              <div className="rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-5">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                  <ShieldCheckIcon className="h-5 w-5" />
                  <span>Partner Support Commitment</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs font-medium text-[#243b53]">
                  <li>• Dedicated routing for COA, CTD dossier &amp; QA queries</li>
                  <li>• NDA-ready technical evaluation for contract testing</li>
                  <li>• Direct institutional &amp; export distribution desk</li>
                </ul>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-slate-100 p-8 text-sm text-[#486581]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <PartnerBadges />
    </>
  );
}
