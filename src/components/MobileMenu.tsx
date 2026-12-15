"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContent } from "./ContentProvider";
import { whatsappUrl } from "@/lib/content/helpers";
import { CloseIcon, MailIcon, PhoneIcon } from "./Icons";

const ROW =
  "flex w-full items-center justify-between border-b border-slate-100 px-5 py-3.5 text-left text-base font-bold transition-colors";

/** Sidebar menu for phones and tablets. */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { company: COMPANY, navigation, coreServices } = useContent();
  const NAV_LINKS = navigation.links;
  const SECTIONS: Record<string, { label: string; href: string }[]> = {
    "/about": [
      { label: "About Us", href: "/about" },
      { label: "Quality", href: "/quality" },
      { label: "Responsibility", href: "/responsibility" },
    ],
    "/products": [{ label: "All Products", href: "/products" }, ...navigation.business],
    "/services": [
      { label: "All Services", href: "/services" },
      ...coreServices.items.map((s) => ({ label: s.title, href: s.href })),
    ],
  };
  const WHATSAPP_URL = whatsappUrl(
    COMPANY.phone,
    "Hello Merrix Life Sciences, I would like to connect with your team."
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  // A modal <dialog> traps focus, closes on Escape and blocks the page behind.
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    else if (!open && element.open) element.close();
  }, [open]);

  // Turning a tablet to the desktop layout must not leave the page blocked.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && onClose();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [onClose]);

  const isCurrent = (href: string) =>
    href === "/"
      ? pathname === "/"
      : [href, ...(SECTIONS[href] ?? []).map((s) => s.href)].some((path) =>
          pathname.startsWith(path)
        );

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      onClose={onClose}
      // Only a click on the dimmed backdrop lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="merrix-drawer m-0 ml-auto h-dvh max-h-none w-[min(20rem,86vw)] max-w-none bg-white p-0 shadow-2xl backdrop:bg-black/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b-[3px] border-[#c9510c] px-5">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <Image
              src={COMPANY.logo}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-wide text-[#0f2942]">
                {COMPANY.shortName}
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#486581]">
                {COMPANY.subtitle}
              </span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="-mr-2 cursor-pointer rounded-full p-2 text-[#102a43] hover:bg-slate-100"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto">
          <ul>
            {NAV_LINKS.map((item) => {
              const submenu = SECTIONS[item.href];
              const color = isCurrent(item.href)
                ? "text-[#c9510c]"
                : "text-[#0f2942]";

              if (!submenu) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`${ROW} ${color}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const isExpanded = expanded === item.href;
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpanded(isExpanded ? null : item.href)}
                    className={`cursor-pointer ${ROW} ${color}`}
                  >
                    {item.label}
                    <svg
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {isExpanded && (
                    <ul className="border-b border-slate-100 bg-[#fff6f0] py-1.5">
                      {submenu.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={onClose}
                            className={`block py-2.5 pl-8 pr-5 text-sm ${
                              pathname === sub.href
                                ? "font-bold text-[#c9510c]"
                                : "text-[#333] hover:text-[#b04508]"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 space-y-3 border-t border-slate-200 bg-slate-50 px-5 py-4">
          <div className="grid grid-cols-2 gap-3">
            <a
              href={COMPANY.phoneHref}
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-full bg-[#c9510c] py-2.5 text-sm font-bold text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Us
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-center rounded-full bg-[#0f7a3d] py-2.5 text-sm font-bold text-white"
            >
              WhatsApp
            </a>
          </div>
          <a
            href={`mailto:${COMPANY.email}`}
            className="flex items-center justify-center gap-2 break-all text-sm text-[#486581]"
          >
            <MailIcon className="h-4 w-4 shrink-0" />
            {COMPANY.email}
          </a>
        </div>
      </div>
    </dialog>
  );
}
