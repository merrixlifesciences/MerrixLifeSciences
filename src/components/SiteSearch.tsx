"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchSite, type SearchEntry } from "@/data/search";
import { CloseIcon, SearchIcon } from "./Icons";

const QUICK_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

/** Search button in the header; opens a panel that searches the whole site. */
export function SiteSearch({
  open,
  onOpenChange,
  catalogEntries,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  catalogEntries: SearchEntry[];
}) {
  const router = useRouter();
  const button = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = searchSite(query, catalogEntries);
  const typed = query.trim().length > 0;

  const close = () => {
    onOpenChange(false);
    setQuery("");
    setActive(0);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      button.current?.focus();
    } else if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setActive((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setActive((index) => (index - 1 + results.length) % results.length);
    }
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const target = results[active];
    if (!target) return;
    close();
    router.push(target.href);
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={open ? "Close search" : "Search the site"}
        aria-expanded={open}
        onClick={() => (open ? close() : onOpenChange(true))}
        className="cursor-pointer text-[#243b53] hover:text-[#c9510c]"
      >
        {open ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <SearchIcon className="h-5 w-5" />
        )}
      </button>

      {open && (
        <>
          {/* Clicking the dimmed page closes the panel. */}
          <div
            aria-hidden="true"
            onClick={close}
            className="absolute inset-x-0 top-full h-screen bg-black/30"
          />
          <div
            onKeyDown={onKeyDown}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white shadow-xl"
          >
            <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6">
              <form role="search" onSubmit={onSubmit}>
                <div className="flex items-center gap-3 rounded-full border-2 border-[#c9510c] px-5 py-3">
                  <SearchIcon className="h-5 w-5 shrink-0 text-[#c9510c]" />
                  <input
                    type="text"
                    role="combobox"
                    aria-label="Search the site"
                    aria-expanded={results.length > 0}
                    aria-controls="site-search-results"
                    aria-activedescendant={
                      results.length ? `site-search-${active}` : undefined
                    }
                    autoFocus
                    autoComplete="off"
                    enterKeyHint="search"
                    maxLength={80}
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setActive(0);
                    }}
                    placeholder="Search products, services, pages..."
                    className="w-full min-w-0 bg-transparent text-base text-[#111] outline-none placeholder:text-slate-500"
                  />
                </div>
              </form>

              <ul
                id="site-search-results"
                role="listbox"
                aria-label="Search results"
                className="mt-3"
              >
                {results.map((result, index) => (
                  <li
                    key={result.href}
                    id={`site-search-${index}`}
                    role="option"
                    aria-selected={index === active}
                  >
                    <Link
                      href={result.href}
                      onClick={close}
                      onMouseEnter={() => setActive(index)}
                      className={`flex items-center justify-between gap-4 rounded-lg px-4 py-2.5 ${
                        index === active ? "bg-[#fff6f0]" : ""
                      }`}
                    >
                      <span className="text-base text-[#0f2942]">
                        {result.title}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#fdeee3] px-2.5 py-0.5 text-sm text-[#b04508]">
                        {result.group}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <p role="status" className="px-4 text-base text-[#486581]">
                {typed && !results.length && "No results found. Try another word."}
              </p>

              {!typed && (
                <div className="flex flex-wrap items-center gap-2.5 px-1">
                  <span className="text-sm text-[#486581]">Quick links:</span>
                  {QUICK_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={close}
                      className="rounded-full border border-slate-300 px-4 py-1.5 text-sm text-[#333] hover:border-[#c9510c] hover:text-[#b04508]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
