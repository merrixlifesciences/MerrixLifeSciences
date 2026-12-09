"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LATEST_INSIGHTS, InsightItem } from "@/data/site";
import { CloseIcon } from "./Icons";

export function InsightsSection() {
  const [selected, setSelected] = useState<InsightItem | null>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section className="bg-[#f3fbfb] py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
              <span className="h-0.5 w-6 bg-[#0d9b8c]" />
              <span>Latest Insights</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              News, Updates &amp; Highlights
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="merrix-3d-btn-light inline-flex items-center self-start rounded-full border border-[#0d9b8c]/50 bg-white px-5 py-2 text-sm font-semibold text-[#0f2942] hover:border-[#0d9b8c] hover:bg-[#0d9b8c] hover:text-white sm:self-auto cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 md:gap-6">
          {LATEST_INSIGHTS.map((item, idx) => (
            <article
              key={item.slug}
              onClick={() => setSelected(item)}
              className={`group cursor-pointer overflow-hidden rounded-2xl border border-teal-900/10 bg-white merrix-card-shadow transition-all hover:-translate-y-1 hover:border-[#0d9b8c]/40 ${
                idx === LATEST_INSIGHTS.length - 1
                  ? "col-span-2 md:col-span-1"
                  : ""
              }`}
            >
              <div className="relative aspect-[3/1] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 48vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2 left-2.5 sm:bottom-3 sm:left-4 rounded-full bg-[#0d9b8c] px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[12px] font-semibold tracking-wide text-white shadow-xs">
                  {item.tag}
                </span>
              </div>

              <div className="p-3.5 sm:p-5">
                <h3 className="text-sm sm:text-[18.5px] font-bold leading-snug text-[#0f2942] group-hover:text-[#0d9b8c] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-[15px] leading-snug sm:leading-relaxed text-[#486581]">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/1] w-full bg-slate-100">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f2942] shadow-md hover:bg-white cursor-pointer"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
              <span className="absolute left-5 top-5 rounded-full bg-[#0d9b8c] px-3.5 py-1 text-xs font-semibold text-white">
                {selected.tag}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0d9b8c]">
                {selected.date}
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold text-[#0f2942]">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#486581]">
                {selected.fullText}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <Link
                  href="/contact"
                  className="merrix-3d-btn inline-flex items-center justify-center rounded-full bg-[#0d9b8c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b8377]"
                >
                  Connect With Our Team
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-sm font-semibold text-slate-500 hover:text-[#0f2942] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View All Insights Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#0d9b8c]">
                  Merrix Newsroom
                </p>
                <h3 className="text-2xl font-extrabold text-[#0f2942]">
                  All Updates &amp; Highlights
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowAllModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0f2942] hover:bg-slate-200 cursor-pointer"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-4">
              {LATEST_INSIGHTS.map((item) => (
                <div
                  key={item.slug}
                  className="rounded-2xl border border-slate-200/80 p-5 hover:border-[#0d9b8c]/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#e6f7f5] px-3 py-0.5 text-xs font-semibold text-[#0d9b8c]">
                      {item.tag}
                    </span>
                    <span className="text-xs text-slate-500">{item.date}</span>
                  </div>
                  <h4 className="mt-2 text-lg font-bold text-[#0f2942]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#486581]">
                    {item.fullText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
