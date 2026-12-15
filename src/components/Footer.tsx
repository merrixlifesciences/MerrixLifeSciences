import React from "react";
import Link from "next/link";
import { getContent } from "@/lib/content/load";

const FOOTER_COLUMNS = [
  {
    title: "About Merrix",
    links: [
      { label: "Vision & Values", href: "/about#vision-values" },
      { label: "Responsibility", href: "/responsibility" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "Products", href: "/products" },
      { label: "Innovation", href: "/rd" },
      { label: "Quality", href: "/quality" },
    ],
  },
  {
    title: "Work With Us",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Current Openings", href: "/careers#openings" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Partner with us", href: "/contact" },
    ],
  },
];

const HEADING = "text-lg font-black uppercase text-[#ffab70]";

export async function Footer() {
  const COMPANY = await getContent("company");
  return (
    <footer className="text-white">
      <div className="bg-[#0f2942]">
        <div className="mx-auto grid max-w-[1188px] grid-cols-2 gap-x-6 gap-y-10 px-4 py-16 sm:grid-cols-3 sm:px-6 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className={HEADING}>{column.title}</h3>
              <ul className="mt-5 space-y-3.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className={HEADING}>Get in Touch</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a href={COMPANY.phoneHref} className="hover:underline">
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="break-all hover:underline"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="leading-relaxed">{COMPANY.addressLine}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Extra right padding on small screens keeps text clear of the WhatsApp button. */}
      <div className="bg-black">
        <div className="mx-auto flex max-w-[1188px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-5 pr-20 text-sm sm:px-6">
          <p>{COMPANY.copyright}</p>
          <p className="flex gap-2">
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/disclaimer" className="hover:underline">
              Disclaimer
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
