"use client";

import React, { useMemo, useState } from "react";
import { CAREERS_LIST, COMPANY } from "@/data/site";
import {
  CheckCircleIcon,
  CloseIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

const DEPARTMENT_FILTERS = [
  "All Departments",
  "R&D",
  "QA & Regulatory",
  "Analytical Testing",
  "Commercial",
];

export function CareersClient() {
  const [selectedFilter, setSelectedFilter] = useState("All Departments");
  const [applyingFor, setApplyingFor] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredRoles = useMemo(() => {
    if (selectedFilter === "All Departments") return CAREERS_LIST;
    return CAREERS_LIST.filter((role) =>
      role.department.toLowerCase().includes(selectedFilter.toLowerCase())
    );
  }, [selectedFilter]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-[#f3fbfb] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
                <span className="h-0.5 w-6 bg-[#0d9b8c]" />
                <span>Open Positions</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942]">
                Current Opportunities ({filteredRoles.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEPARTMENT_FILTERS.map((dept) => {
                const active = selectedFilter === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedFilter(dept)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "merrix-3d-btn bg-[#0d9b8c] text-white"
                        : "merrix-3d-btn-light border border-teal-900/10 bg-white text-[#243b53] hover:border-[#0d9b8c] hover:text-[#0d9b8c]"
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:gap-6">
            {filteredRoles.map((role) => (
              <div
                key={role.title}
                className="group flex flex-col justify-between rounded-2xl border border-teal-900/10 border-t-4 sm:border-t sm:border-l-4 border-t-[#0d9b8c] sm:border-l-[#0d9b8c] bg-white p-3.5 sm:p-6 md:p-7 merrix-card-shadow transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0d9b8c]/45"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                    <span className="rounded-full bg-[#e6f7f5] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold text-[#0b8074]">
                      {role.department}
                    </span>
                    <span className="hidden sm:inline-block rounded-full bg-[#f3fbfb] px-3 py-1 text-xs font-semibold text-[#486581]">
                      {role.type} · {role.experience}
                    </span>
                  </div>
                  <h3 className="mt-2.5 sm:mt-3.5 text-sm sm:text-xl font-extrabold leading-snug text-[#0f2942] transition-colors group-hover:text-[#0d9b8c]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 line-clamp-3 sm:line-clamp-none text-[11.5px] sm:text-sm leading-snug sm:leading-relaxed text-[#486581]">
                    {role.summary}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-6 flex flex-col items-stretch gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
                  <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#334e68]">
                    <MapPinIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#0d9b8c]" />
                    <span className="truncate">{role.location}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setApplyingFor(role.title);
                      setSubmitted(false);
                    }}
                    className="merrix-3d-btn inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#0d9b8c] px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-semibold text-white hover:bg-[#0a8275] cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Talent Pool Banner */}
      <section className="bg-gradient-to-r from-[#073a3e] via-[#0a6b63] to-[#0d9b8c] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
                <span className="h-0.5 w-6 bg-teal-200" />
                <span>General Applications</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Don&apos;t See a Matching Role Right Now?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Share your CV directly with our HR &amp; Talent team in Okhla
                Phase-1, New Delhi — we are always glad to connect with skilled
                pharma and laboratory professionals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  "Career Application - Merrix Life Sciences"
                )}`}
                className="merrix-3d-btn-light inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#073a3e] hover:bg-[#e6f7f5]"
              >
                <MailIcon className="h-4 w-4 text-[#0d9b8c]" />
                <span>Send Your CV</span>
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>{COMPANY.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {applyingFor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setApplyingFor(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0d9b8c]">
                  Apply at {COMPANY.name}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#0f2942]">
                  {applyingFor}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setApplyingFor(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#0f2942] hover:bg-slate-200 cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e6f7f5] text-[#0d9b8c]">
                  <CheckCircleIcon className="h-7 w-7" />
                </div>
                <h4 className="text-lg font-bold text-[#0f2942]">
                  Application Received
                </h4>
                <p className="text-sm text-[#486581]">
                  Thank you for applying for <strong>{applyingFor}</strong>. Our
                  recruitment team in New Delhi will review your profile and
                  reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyingFor(null)}
                  className="mt-2 rounded-full bg-[#0d9b8c] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0f2942]">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Dr. / Mr. / Ms. Your Name"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0d9b8c] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#0f2942]">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="name@example.com"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0d9b8c] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0f2942]">
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0d9b8c] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0f2942]">
                    Experience &amp; Qualification Summary *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="M.Pharm / B.Pharm / M.Sc, years of experience, core QA/R&D skills..."
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0d9b8c] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0d9b8c] py-3 text-sm font-semibold text-white hover:bg-[#0a8275] transition-colors cursor-pointer"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
