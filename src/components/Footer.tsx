import React from "react";
import Link from "next/link";
import { getContent } from "@/lib/content/load";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

const HEADING = "text-lg font-black uppercase text-[#ffab70]";
const CONTACT_ICON = "h-4 w-4 shrink-0 text-[#ffab70]";

export async function Footer() {
  const [COMPANY, footer] = await Promise.all([getContent("company"), getContent("footer")]);
  return (
    <footer className="text-white">
      <div className="bg-[#0f2942]">
        <div className="mx-auto grid max-w-[1188px] grid-cols-2 gap-x-6 gap-y-10 px-4 py-16 sm:grid-cols-3 sm:px-6 lg:grid-cols-5">
          {footer.columns.map((column, i) => (
            <div key={i}>
              <h3 className={HEADING}>{column.title}</h3>
              <ul className="mt-5 space-y-3.5 text-sm">
                {(column.links ?? []).map((link, j) => (
                  <li key={j}>
                    <Link href={link.href || "/"} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className={HEADING}>{footer.contactTitle}</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <PhoneIcon className={CONTACT_ICON} />
                <a href={COMPANY.phoneHref} className="hover:underline">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon className={CONTACT_ICON} />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="min-w-0 break-all hover:underline"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3 leading-relaxed">
                <MapPinIcon className={`${CONTACT_ICON} mt-1`} />
                <span>{COMPANY.addressLine}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black">
        <div className="mx-auto flex max-w-[1188px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-5 text-sm sm:px-6">
          <p>{COMPANY.copyright}</p>
          <p className="flex gap-2">
            <Link href="/privacy-policy" className="hover:underline">
              {footer.privacyLabel}
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/disclaimer" className="hover:underline">
              {footer.disclaimerLabel}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
