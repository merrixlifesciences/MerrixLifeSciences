"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useContent } from "./ContentProvider";
import { Modal } from "./Modal";
import { CloseIcon } from "./Icons";

const GENERAL = "General Application";

const LABEL = "block text-sm text-[#333]";
const FIELD =
  "mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-base text-[#111] focus:border-[#c9510c] focus:outline-none focus:ring-2 focus:ring-[#c9510c]/20";
const BUTTON =
  "cursor-pointer rounded bg-[#c9510c] px-5 py-2.5 text-base text-white transition-colors hover:bg-[#a84308]";

function Required() {
  return <span className="text-red-600"> *</span>;
}

/**
 * There is no server yet, so applying opens the applicant's email app with the
 * details filled in. The CV has to be attached there.
 */
function ApplicationForm({ role }: { role: string }) {
  const { company: COMPANY, jobForm: words } = useContent();
  const [mailUrl, setMailUrl] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const body = [
      "PLEASE ATTACH YOUR CV TO THIS EMAIL BEFORE SENDING.",
      "",
      `Applying for: ${role}`,
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone")}`,
      `City: ${value("city")}`,
      "",
      "Experience and qualifications:",
      value("summary"),
    ].join("\n");

    const url = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      `Job Application: ${role}`
    )}&body=${encodeURIComponent(body)}`;

    setMailUrl(url);
    window.location.assign(url);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
      <div>
        <label htmlFor="apply-name" className={LABEL}>
          {words.nameLabel}
          <Required />
        </label>
        <input
          id="apply-name"
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          className={FIELD}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="apply-email" className={LABEL}>
            {words.emailLabel}
            <Required />
          </label>
          <input
            id="apply-email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor="apply-phone" className={LABEL}>
            {words.phoneLabel}
            <Required />
          </label>
          <input
            id="apply-phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            autoComplete="tel"
            className={FIELD}
          />
        </div>
      </div>
      <div>
        <label htmlFor="apply-city" className={LABEL}>
          {words.cityLabel}
        </label>
        <input
          id="apply-city"
          name="city"
          maxLength={80}
          autoComplete="address-level2"
          className={FIELD}
        />
      </div>
      <div>
        <label htmlFor="apply-summary" className={LABEL}>
          {words.experienceLabel}
          <Required />
        </label>
        <textarea
          id="apply-summary"
          name="summary"
          required
          rows={3}
          maxLength={1000}
          className={FIELD}
        />
      </div>

      <p className="rounded bg-[#fff5ee] px-3 py-2.5 text-sm leading-relaxed">
        <strong>{words.cvBold}</strong>, {words.cvText} See our{" "}
        <Link href="/privacy-policy" className="text-[#b04508] underline">
          Privacy Policy
        </Link>
        .
      </p>

      <button type="submit" className={`w-full font-semibold ${BUTTON}`}>
        {words.submitButton}
      </button>

      <p role="status" className="text-sm leading-relaxed">
        {mailUrl && (
          <>
            Your email app should now be open. Your application is sent only
            after you attach your CV and press send there. If nothing opened,{" "}
            <a href={mailUrl} className="text-[#b04508] underline">
              try again
            </a>{" "}
            or email your CV to {COMPANY.email}.
          </>
        )}
      </p>
    </form>
  );
}

/** Current openings, with the application form in a dialog. */
export function CareersClient() {
  const { company: COMPANY, careers, jobForm: words } = useContent();
  const CAREERS_LIST = careers.jobs;
  const [applyingFor, setApplyingFor] = useState<string | null>(null);

  return (
    <>
      <h3 className="mt-10 text-xl font-bold text-[#0f2942]">
        {words.openingsTitle}
      </h3>

      {CAREERS_LIST.length === 0 ? (
        <p className="mt-3 text-base">
          {words.noOpenings}
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {CAREERS_LIST.map((role) => (
            <li
              key={role.title}
              className="flex flex-col gap-4 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div>
                <h4 className="text-lg font-bold text-[#b04508]">
                  {role.title}
                </h4>
                <p className="mt-1 text-sm text-[#486581]">
                  {role.department} · {role.location} · {role.type} ·{" "}
                  {role.experience}
                </p>
                {role.summary && (
                  <p className="mt-2 max-w-3xl text-base leading-relaxed">
                    {role.summary}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setApplyingFor(role.title)}
                className={`shrink-0 ${BUTTON}`}
              >
                {words.applyButton}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-6 text-base">
        {words.noMatch}{" "}
        <button
          type="button"
          onClick={() => setApplyingFor(GENERAL)}
          className="cursor-pointer text-[#b04508] underline underline-offset-2"
        >
          {words.generalLink}
        </button>
      </p>

      {applyingFor && (
        <Modal
          labelledBy="apply-title"
          onClose={() => setApplyingFor(null)}
          className="max-w-lg rounded-xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-[#486581]">
                {words.applyAt} {COMPANY.name}
              </p>
              <h2 id="apply-title" className="mt-1 text-xl font-bold text-[#c9510c]">
                {applyingFor}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setApplyingFor(null)}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
          <ApplicationForm role={applyingFor} />
        </Modal>
      )}
    </>
  );
}
