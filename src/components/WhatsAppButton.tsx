import React from "react";
import { getContent } from "@/lib/content/load";
import { whatsappUrl as buildWhatsappUrl } from "@/lib/content/helpers";

export async function WhatsAppButton() {
  const COMPANY = await getContent("company");
  const whatsappUrl = buildWhatsappUrl(
    COMPANY.phone,
    "Hello Merrix Life Sciences, I would like to inquire about your products and services."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#2be06e] to-[#1eb856] text-white shadow-[0_14px_28px_-4px_rgba(37,211,102,0.55),inset_0_2px_0_rgba(255,255,255,0.45),inset_0_-3px_0_rgba(16,130,58,0.35)] transition-transform duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      {/* Blinking / pulsing outer ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping"
      />
      {/* Blinking status indicator dot */}
      <span
        aria-hidden="true"
        className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-90" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#25D366] bg-white" />
      </span>

      {/* Official WhatsApp Icon */}
      <svg
        className="relative z-10 h-7 w-7 fill-current"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12.031 2C6.508 2 2.022 6.486 2.022 12.008c0 1.766.461 3.49 1.337 5.012L2 22l5.107-1.339a9.97 9.97 0 0 0 4.924 1.298h.004c5.522 0 10.008-4.486 10.008-10.008C22.043 6.486 17.554 2 12.031 2Zm5.822 14.23c-.245.691-1.43 1.32-1.976 1.402-.496.074-1.138.105-1.836-.117-.424-.134-.968-.313-1.664-.613-2.928-1.265-4.84-4.212-4.986-4.407-.147-.195-1.19-1.584-1.19-3.021 0-1.437.752-2.144 1.019-2.437.267-.292.583-.366.777-.366.195 0 .39.002.56.01.18.009.42-.068.657.501.245.587.83 2.023.903 2.169.073.147.122.317.024.512-.097.195-.146.317-.292.487-.146.171-.307.381-.438.512-.146.146-.299.305-.129.597.171.293.758 1.251 1.628 2.026 1.119.997 2.062 1.307 2.354 1.453.292.146.463.122.634-.073.171-.195.73-.853.925-1.145.195-.293.39-.244.657-.147.268.098 1.698.801 1.99.947.292.147.487.22.56.341.073.122.073.707-.172 1.398Z" />
      </svg>
    </a>
  );
}
