"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useContent } from "./ContentProvider";
import { MenuIcon } from "./Icons";
import { MobileMenu } from "./MobileMenu";
import { SiteSearch } from "./SiteSearch";
import type { SearchEntry } from "@/data/search";

export function Navbar({ catalogEntries }: { catalogEntries: SearchEntry[] }) {
  const pathname = usePathname();
  const { company: COMPANY, navigation, coreServices } = useContent();
  const NAV_LINKS = navigation.links;
  // Dropdown entries, keyed by the nav link they hang from.
  const SUBMENUS: Record<string, { label: string; href: string }[]> = {
    "/about": navigation.about,
    "/products": navigation.business,
    "/services": coreServices.items.map((s) => ({ label: s.title, href: s.href })),
  };
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = () => setMobileOpen(false);
  // The logo goes home, so the desktop bar does not repeat it.
  const desktopLinks = NAV_LINKS.filter((item) => item.href !== "/");

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_10px_rgba(0,0,0,0.1)]">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => {
            setMobileOpen(false);
            setSearchOpen(false);
          }}
        >
          <Image
            src={COMPANY.logo}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
            loading="eager"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[18px] font-extrabold tracking-wide text-[#0f2942]">
              {COMPANY.shortName}
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#486581]">
              {COMPANY.subtitle}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-7 lg:gap-5 xl:gap-7">
          <nav
            aria-label="Primary Navigation"
            className="hidden h-16 items-stretch gap-5 lg:flex xl:gap-7"
          >
            {desktopLinks.map((item) => {
              const submenu = SUBMENUS[item.href];
              // Pages listed in a dropdown light up their parent link too.
              const isActive = [item.href, ...(submenu ?? []).map((s) => s.href)].some(
                (href) => pathname.startsWith(href)
              );
              return (
                <div key={item.href} className="group relative flex items-center">
                  <Link
                    href={item.href}
                    onClick={(e) => e.currentTarget.blur()}
                    className={`flex items-center gap-1 text-sm transition-colors hover:text-[#c9510c] ${
                      isActive ? "text-[#c9510c]" : "text-[#5f6b73]"
                    }`}
                  >
                    {item.label}
                    {submenu && (
                      <svg
                        aria-hidden="true"
                        className="h-3 w-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    )}
                  </Link>
                  {submenu && (
                    <ul
                      // A long list is split into two columns, filled top to bottom, so it never runs off the screen.
                      style={
                        submenu.length > 8
                          ? { gridAutoFlow: "column", gridTemplateRows: `repeat(${Math.ceil(submenu.length / 2)}, auto)` }
                          : undefined
                      }
                      className={`invisible absolute left-0 top-full border-t-[3px] border-[#c9510c] bg-white py-2 opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
                        submenu.length > 8 ? "grid w-[30rem] max-w-[calc(100vw-2rem)] grid-cols-2" : "w-60"
                      }`}
                    >
                      {submenu.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={(e) => e.currentTarget.blur()}
                            className="block px-5 py-2 text-sm text-[#5f6b73] hover:bg-[#fff6f0] hover:text-[#c9510c]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>

          <SiteSearch
            catalogEntries={catalogEntries}
            open={searchOpen}
            onOpenChange={(open) => {
              setSearchOpen(open);
              if (open) setMobileOpen(false);
            }}
          />

          {navigation.ctaLabel && (
            <Link
              href={navigation.ctaHref || "/contact"}
              className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-[#0b2341] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9510c] lg:inline-flex xl:px-6"
            >
              {navigation.ctaLabel}
            </Link>
          )}

          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen(true);
              setSearchOpen(false);
            }}
            className="-ml-3 inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-[#102a43] hover:bg-slate-100 lg:hidden"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={closeMenu} />
    </header>
  );
}
