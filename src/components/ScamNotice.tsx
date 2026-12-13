"use client";

import React, { useState } from "react";
import { Modal } from "./Modal";

/** Warning about fake job offers, shown when the Careers page opens. */
export function ScamNotice({ text }: { text: string }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <Modal
      labelledBy="scam-title"
      onClose={() => setOpen(false)}
      className="max-w-2xl rounded text-center"
    >
      <h2 id="scam-title" className="text-2xl font-bold text-[#c9510c]">
        Beware of Job Scams and Fake Job Advertisements
      </h2>
      <p className="mt-4 text-left text-base leading-relaxed">{text}</p>
      <form method="dialog">
        <button className="mt-5 cursor-pointer rounded-full bg-[#c9510c] px-8 py-2 text-base font-semibold text-white hover:bg-[#a84308]">
          OK
        </button>
      </form>
    </Modal>
  );
}
