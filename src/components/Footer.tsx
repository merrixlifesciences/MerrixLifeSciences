import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/data/site";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#073a3e] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full overflow-hidden bg-white/10 ring-1 ring-white/25">
                <Image
                  src="/images/merrix-logo.png"
                  alt="Merrix Life Sciences Logo"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-wide text-white">
                  {COMPANY.shortName}
                </span>
                <span className="mt-1 text-[11px] font-semibold tracking-[0.22em] text-teal-200/85">
                  {COMPANY.subtitle}
                </span>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-teal-100/80">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-teal-100/80">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="/about"
                className="hover:text-white transition-colors"
              >
                About Us
              </Link>
              <Link href="/rd" className="hover:text-white transition-colors">
                R&amp;D
              </Link>
              <Link
                href="/products"
                className="hover:text-white transition-colors"
              >
                Products
              </Link>
              <Link
                href="/careers"
                className="hover:text-white transition-colors"
              >
                Careers
              </Link>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Get in Touch */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-teal-100/85">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-300">
                    <PhoneIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-300">
                    <MailIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-300">
                  <MapPinIcon className="h-3.5 w-3.5" />
                </span>
                <span className="leading-relaxed">{COMPANY.addressLine}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#052d30]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-teal-100/75 sm:flex-row sm:px-6 lg:px-8">
          <p>{COMPANY.copyright}</p>
          <p>Okhla Phase-1, New Delhi — 110020</p>
        </div>
      </div>
    </footer>
  );
}
