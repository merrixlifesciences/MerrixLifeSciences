"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircleIcon } from "./Icons";

const INQUIRY_TOPICS = [
  "General Inquiry",
  "Product Portfolio & Supply",
  "Analytical & Testing Services",
  "Regulatory & Dossier Support",
  "Distribution Partnership",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const prefilledProduct = searchParams.get("product");
  const prefilledService = searchParams.get("service");

  const initialTopic = prefilledProduct
    ? "Product Portfolio & Supply"
    : prefilledService
    ? "Analytical & Testing Services"
    : "General Inquiry";

  const initialMessage = prefilledProduct
    ? `Please share product specifications, pricing, and availability for ${prefilledProduct}.`
    : prefilledService
    ? `We would like to discuss ${prefilledService} requirements with your technical team.`
    : "";

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState(initialMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-teal-900/10 bg-[#f3fbfb] p-8 sm:p-12 text-center space-y-4 merrix-card-shadow">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0d9b8c] text-white shadow-md shadow-teal-600/20">
          <CheckCircleIcon className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#0f2942]">
          Thank You, {name || "Partner"}!
        </h3>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-[#486581]">
          Your inquiry regarding <strong>{topic}</strong>
          {organization ? ` from ${organization}` : ""} has been logged for our
          New Delhi corporate desk. Our team will respond within 1 business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="inline-flex items-center justify-center rounded-full bg-[#0d9b8c] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0a8275] transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-teal-900/10 border-t-4 border-t-[#0d9b8c] bg-white p-6 sm:p-8 merrix-card-shadow space-y-5"
    >
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0d9b8c]">
          <span className="h-0.5 w-5 bg-[#0d9b8c]" />
          <span>Direct Inquiry</span>
        </div>
        <h2 className="mt-2 text-2xl font-extrabold text-[#0f2942] sm:text-3xl">
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-[#486581]">
          Connect with our formulation, testing, or commercial distribution
          specialists.
        </p>
      </div>

      {/* Quick Topic Pills */}
      <div>
        <span className="block text-xs font-semibold text-[#0f2942] mb-2">
          Select Inquiry Focus
        </span>
        <div className="flex flex-wrap gap-2">
          {INQUIRY_TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "merrix-3d-btn bg-[#0d9b8c] text-white"
                    : "merrix-3d-btn-light border border-slate-200 bg-[#fafdfd] text-[#334e68] hover:border-[#0d9b8c] hover:text-[#0d9b8c]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#0f2942]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#0f2942] focus:border-[#0d9b8c] focus:ring-2 focus:ring-[#0d9b8c]/15 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-org"
            className="block text-xs font-semibold text-[#0f2942]"
          >
            Company / Institution
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Hospital, Pharma Co., or Lab"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#0f2942] focus:border-[#0d9b8c] focus:ring-2 focus:ring-[#0d9b8c]/15 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[#0f2942]"
          >
            Business Email *
          </label>
          <input
            id="contact-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#0f2942] focus:border-[#0d9b8c] focus:ring-2 focus:ring-[#0d9b8c]/15 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-[#0f2942]"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#0f2942] focus:border-[#0d9b8c] focus:ring-2 focus:ring-[#0d9b8c]/15 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#0f2942]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your pharmaceutical, testing, or distribution requirements..."
          className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#0f2942] focus:border-[#0d9b8c] focus:ring-2 focus:ring-[#0d9b8c]/15 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <span className="text-xs font-medium text-[#627d98]">
          Typical response time: within 24 business hours
        </span>
        <button
          type="submit"
          className="merrix-3d-btn inline-flex w-full items-center justify-center rounded-full bg-[#0d9b8c] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0a8275] cursor-pointer sm:w-auto"
        >
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}
