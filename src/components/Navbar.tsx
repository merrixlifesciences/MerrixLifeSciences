"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { COMPANY, NAV_LINKS } from "@/data/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-teal-900/10 shadow-[0_6px_24px_-8px_rgba(15,41,66,0.12)]">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full overflow-hidden ring-2 ring-[#0d9b8c]/15 shadow-[0_6px_14px_-4px_rgba(15,41,66,0.2)]">
            <Image
              src="/images/merrix-logo.png"
              alt="Merrix Life Sciences Logo"
              width={44}
              height={44}
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[18px] sm:text-[20px] font-extrabold tracking-wide text-[#0f2942] group-hover:text-[#0d9b8c] transition-colors">
              {COMPANY.shortName}
            </span>
            <span className="mt-0.5 sm:mt-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] sm:tracking-[0.22em] text-[#486581]">
              {COMPANY.subtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[16px] font-medium transition-colors ${
                  isActive
                    ? "text-[#0d9b8c] font-semibold"
                    : "text-[#243b53] hover:text-[#0d9b8c]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#0d9b8c]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={COMPANY.phoneHref}
            aria-label={`Call ${COMPANY.phone}`}
            className="merrix-3d-btn-light inline-flex items-center gap-2 rounded-full border border-[#0d9b8c]/35 bg-white p-1.5 sm:px-4 sm:py-2 text-sm font-semibold text-[#0f2942] hover:border-[#0d9b8c] hover:bg-[#f1fafa] hover:text-[#0d9b8c]"
          >
            <span className="flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-[#e6f7f5] text-[#0d9b8c]">
              <PhoneIcon className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline">{COMPANY.phone}</span>
          </a>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg p-2 text-[#102a43] hover:bg-slate-100"
          >
            {mobileOpen ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#e6f7f5] text-[#0d9b8c] font-semibold"
                      : "text-[#243b53] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={COMPANY.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0d9b8c] px-4 py-2.5 text-sm font-semibold text-white sm:hidden"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {COMPANY.phone}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
