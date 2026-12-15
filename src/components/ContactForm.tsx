"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useContent } from "./ContentProvider";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { submitEnquiry } from "@/app/(site)/contact/actions";

const INQUIRY_TOPICS = [
  "General Inquiry",
  "Product Portfolio & Supply",
  "Regulatory & Dossier Support",
  "Distribution Partnership",
];

const LABEL = "block text-sm font-bold text-[#0f2942]";
const FIELD =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-base text-[#111] transition-colors placeholder:text-slate-500 hover:border-slate-300 focus:border-[#c9510c] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c9510c]/15";
const PANEL_ICON =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#ffb27a]";
const PANEL_LINK = "underline-offset-2 hover:underline";

function Required() {
  return <span className="text-red-600"> *</span>;
}

/**
 * Sends the message to our database, where the team reads it in the admin
 * panel. If the database is not connected, it opens the visitor's email app
 * with the message filled in instead.
 */
export function ContactForm() {
  const COMPANY = useContent().company;
  const searchParams = useSearchParams();
  const product = searchParams.get("product")?.slice(0, 120);
  const service = searchParams.get("service")?.slice(0, 120);

  const [mailUrl, setMailUrl] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const initialMessage = product
    ? `Please share product specifications, pricing, and availability for ${product}.`
    : service
    ? `We would like to discuss ${service} requirements with your technical team.`
    : "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    setFeedback(null);
    setMailUrl("");
    setSending(true);
    let result: Awaited<ReturnType<typeof submitEnquiry>>;
    try {
      result = await submitEnquiry(data);
    } catch {
      result = { status: "error", message: "We could not send your message. Please try again or email us." };
    }
    setSending(false);

    if (result.status === "saved") {
      form.reset();
      setFeedback({ ok: true, text: "Thank you! Your message has been sent. Our team will get back to you soon." });
      return;
    }
    if (result.status === "error") {
      setFeedback({ ok: false, text: result.message });
      return;
    }

    const body = [
      `Name: ${value("name")}`,
      `Company: ${value("company")}`,
      `Country: ${value("country")}`,
      `City / District: ${value("city")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone")}`,
      "",
      value("message"),
    ].join("\n");

    const url = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      value("topic")
    )}&body=${encodeURIComponent(body)}`;

    setMailUrl(url);
    window.location.assign(url);
  };

  return (
    <div className="grid overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-28px_rgba(15,41,66,0.35)] lg:grid-cols-[340px_1fr]">
      <div className="relative overflow-hidden bg-[#0f2942] p-7 text-white sm:p-9">
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#c9510c]/30"
        />
        <h2 className="text-2xl font-bold">Send us a message</h2>
        <span aria-hidden="true" className="mt-3 block h-1 w-16 bg-[#c9510c]" />
        <p className="mt-5 text-base leading-relaxed text-slate-200">
          Fill in the form and tell us what you need. Fields marked * are
          required.
        </p>

        <ul className="relative mt-8 space-y-5 text-base">
          <li className="flex items-center gap-4">
            <span className={PANEL_ICON}>
              <PhoneIcon className="h-5 w-5" />
            </span>
            <a href={COMPANY.phoneHref} className={PANEL_LINK}>
              {COMPANY.phone}
            </a>
          </li>
          <li className="flex items-center gap-4">
            <span className={PANEL_ICON}>
              <MailIcon className="h-5 w-5" />
            </span>
            <a
              href={`mailto:${COMPANY.email}`}
              className={`min-w-0 break-all ${PANEL_LINK}`}
            >
              {COMPANY.email}
            </a>
          </li>
          <li className="flex items-start gap-4">
            <span className={PANEL_ICON}>
              <MapPinIcon className="h-5 w-5" />
            </span>
            <address className="not-italic leading-relaxed">
              {COMPANY.addressFormatted.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </li>
        </ul>
        <p className="relative mt-8 border-t border-white/15 pt-5 text-sm text-slate-300">
          Mon – Sat, 9:30 AM – 6:30 PM
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-9">
        {/* Bots fill this in, people never see it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <fieldset>
          <legend className={LABEL}>What is your query about?</legend>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {INQUIRY_TOPICS.map((topic) => (
              <label key={topic} className="cursor-pointer">
                <input
                  type="radio"
                  name="topic"
                  value={topic}
                  defaultChecked={
                    topic === INQUIRY_TOPICS[product ? 1 : 0]
                  }
                  className="peer sr-only"
                />
                <span className="block rounded-full border border-slate-300 px-4 py-2 text-sm text-[#333] transition-colors hover:border-[#c9510c] peer-checked:border-[#c9510c] peer-checked:bg-[#c9510c] peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-[#c9510c]/30">
                  {topic}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={LABEL}>
              Name
              <Required />
            </label>
            <input
              id="contact-name"
              name="name"
              placeholder="Your full name"
              required
              maxLength={100}
              autoComplete="name"
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="contact-company" className={LABEL}>
              Company Name
            </label>
            <input
              id="contact-company"
              name="company"
              placeholder="Your company"
              maxLength={150}
              autoComplete="organization"
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="contact-country" className={LABEL}>
              Country
              <Required />
            </label>
            <input
              id="contact-country"
              name="country"
              placeholder="Your country"
              required
              maxLength={60}
              autoComplete="country-name"
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="contact-city" className={LABEL}>
              City / District
              <Required />
            </label>
            <input
              id="contact-city"
              name="city"
              placeholder="Your city"
              required
              maxLength={80}
              autoComplete="address-level2"
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={LABEL}>
              Email Address
              <Required />
            </label>
            <input
              id="contact-email"
              name="email"
              placeholder="you@example.com"
              type="email"
              required
              maxLength={150}
              autoComplete="email"
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className={LABEL}>
              Phone
            </label>
            <input
              id="contact-phone"
              name="phone"
              placeholder="Your phone number"
              type="tel"
              maxLength={20}
              autoComplete="tel"
              className={FIELD}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={LABEL}>
            Message
            <Required />
          </label>
          {/* The key refills the box when a link brings a different product. */}
          <textarea
            key={initialMessage}
            id="contact-message"
            name="message"
            placeholder="How can we help you?"
            required
            rows={5}
            maxLength={1200}
            defaultValue={initialMessage}
            className={FIELD}
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#627d98]">
            See our{" "}
            <Link href="/privacy-policy" className="text-[#b04508] underline">
              Privacy Policy
            </Link>{" "}
            for how we handle your details.
          </p>
          <button
            type="submit"
            disabled={sending}
            className="merrix-3d-btn shrink-0 cursor-pointer rounded-full bg-[#c9510c] px-8 py-3.5 text-base font-bold uppercase text-white hover:bg-[#a84308] disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>
        </div>

        <p
          role="status"
          className="rounded-lg bg-[#fff6f0] p-4 text-base leading-relaxed text-[#333] empty:hidden"
        >
          {feedback && (
            <span className={feedback.ok ? "text-emerald-800" : "text-red-700"}>
              {feedback.text}
            </span>
          )}
          {mailUrl && (
            <>
              Your email app should now be open with the message filled in. Please
              press send there. If nothing opened,{" "}
              <a href={mailUrl} className="text-[#b04508] underline">
                try again
              </a>{" "}
              or write to {COMPANY.email}.
            </>
          )}
        </p>
      </form>
    </div>
  );
}
