"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/admin/actions";
import { AdminIcon, type AdminIconName } from "./AdminIcons";

type NavItem = { href: string; label: string; icon: AdminIconName; badge?: "unread" };

const NAV: { heading?: string; items: NavItem[] }[] = [
  {
    items: [
      { href: "/admin", label: "Dashboard", icon: "dashboard" },
      { href: "/admin/enquiries", label: "Enquiries", icon: "mail", badge: "unread" },
    ],
  },
  {
    heading: "Website pages",
    items: [
      { href: "/admin/pages/home", label: "Home", icon: "home" },
      { href: "/admin/pages/about", label: "About", icon: "info" },
      { href: "/admin/pages/products", label: "Products page", icon: "layout" },
      { href: "/admin/pages/services", label: "Services", icon: "truck" },
      { href: "/admin/pages/rd", label: "R&D", icon: "bulb" },
      { href: "/admin/pages/quality", label: "Quality", icon: "shield" },
      { href: "/admin/pages/responsibility", label: "Responsibility", icon: "heart" },
      { href: "/admin/pages/careers", label: "Careers", icon: "briefcase" },
      { href: "/admin/pages/news", label: "News", icon: "news" },
      { href: "/admin/pages/contact", label: "Contact", icon: "mail" },
      { href: "/admin/pages/legal", label: "Privacy & Disclaimer", icon: "shield" },
      { href: "/admin/custom-pages", label: "Custom pages", icon: "layout" },
    ],
  },
  {
    heading: "Shop",
    items: [
      { href: "/admin/products", label: "Products", icon: "box" },
      { href: "/admin/categories", label: "Categories", icon: "tag" },
      { href: "/admin/media", label: "Media library", icon: "image" },
    ],
  },
  {
    heading: "Setup",
    items: [{ href: "/admin/pages/site", label: "Site settings", icon: "sliders" }],
  },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
}

function Sidebar({
  email,
  unread,
  onNavigate,
}: {
  email: string;
  unread: number;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [toggled, setToggled] = useState<Record<string, { open: boolean; path: string }>>({});
  return (
    <div className="flex h-full flex-col rounded-r-2xl border-r border-[#c9510c]/25 bg-gradient-to-b from-[#0b2036] via-[#0f2942] to-[#0b2036] text-white">
      <Link href="/admin" onClick={onNavigate} className="flex shrink-0 items-center gap-3 px-5 pb-4 pt-5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg shadow-black/30">
          <Image src="/images/merrix-logo.png" alt="" width={40} height={40} className="h-full w-full object-contain" />
        </span>
        <span className="leading-tight">
          <span className="block text-lg font-bold">Merrix</span>
          <span className="block text-sm text-white/75">Admin Panel</span>
        </span>
      </Link>

      <nav aria-label="Admin" className="admin-dark-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-2 pt-1">
        {NAV.map((group, gi) => {
          const hasActive = group.items.some((item) => isActive(pathname, item.href));
          // A group with a heading folds like a drop-down. Every group starts open except
          // "Website pages", which opens by itself when you are on one of its pages.
          // Opening or closing by hand only lasts for the current page.
          const manual = toggled[group.heading ?? ""];
          const startsOpen = group.heading !== "Website pages" || hasActive;
          const open = !group.heading || (manual && manual.path === pathname ? manual.open : startsOpen);
          return (
            <div key={group.heading ?? "top"} className={gi ? "mt-3" : ""}>
              {group.heading && (
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() =>
                    setToggled((t) => ({ ...t, [group.heading as string]: { open: !open, path: pathname } }))
                  }
                  className="mb-1 flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 transition hover:bg-white/5 hover:text-white"
                >
                  {group.heading}
                  <AdminIcon name={open ? "minus" : "plus"} className="h-4 w-4" />
                </button>
              )}
              {open && (
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const active = isActive(pathname, item.href);
                    const badge = item.badge === "unread" && unread > 0 ? unread : undefined;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-3 rounded-xl py-2.5 pr-3.5 text-[15px] font-medium transition ${
                            group.heading ? "pl-6" : "pl-3.5"
                          } ${
                            active
                              ? "bg-gradient-to-r from-[#e8690f] to-[#c9510c] font-semibold text-white shadow-[0_0_18px_rgba(232,105,15,0.4)]"
                              : "text-white/85 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <AdminIcon name={item.icon} className="h-[18px] w-[18px] shrink-0" />
                          {item.label}
                          {badge !== undefined && (
                            <span
                              className={`ml-auto grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-xs font-bold ${
                                active ? "bg-white text-[#c9510c]" : "bg-[#ffb27a] text-[#0f2942]"
                              }`}
                            >
                              {badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 px-4 pb-4 pt-1">
        <p className="flex items-center gap-3 pb-3" title={email}>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ffb27a] text-base font-bold uppercase text-[#0f2942]"
          >
            {email.charAt(0)}
          </span>
          <span className="min-w-0 truncate text-sm text-white/85">{email}</span>
        </p>
        <div className="flex gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#ffb27a]/70 py-2 text-sm font-semibold transition hover:bg-[#ffb27a]/15"
          >
            Website
          </Link>
          <form action={signOut} className="flex-1">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 py-2 text-sm font-semibold transition hover:border-red-400 hover:text-red-300"
            >
              <AdminIcon name="logout" className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function AdminFrame({
  email,
  unread = 0,
  children,
}: {
  email: string;
  unread?: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the phone menu after moving to another page, and on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="admin-root min-h-screen bg-[#f3f5f9] text-slate-800 lg:grid lg:grid-cols-[264px_1fr] print:block print:bg-white">
      <aside className="sticky top-0 hidden h-screen lg:block print:hidden">
        <Sidebar email={email} unread={unread} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#0b2036]/60 backdrop-blur-sm"
          />
          <div key={pathname} className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] shadow-2xl">
            <Sidebar email={email} unread={unread} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex print:hidden items-center justify-between gap-3 border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              <AdminIcon name="menu" />
            </button>
            <span className="hidden text-sm text-slate-500 sm:block">
              Merrix Life Sciences <span className="text-slate-300">/</span>{" "}
              <span className="font-semibold text-[#0f2942]">Admin</span>
            </span>
          </div>

          <Link
            href="/"
            target="_blank"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 lg:hidden"
          >
            Website
          </Link>
        </header>

        <main className="mx-auto w-full max-w-[1400px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
