"use client";

import React, { useEffect, useRef } from "react";

/** A dialog that opens as soon as it is shown. Escape closes it. */
export function Modal({
  labelledBy,
  onClose,
  className = "",
  children,
}: {
  labelledBy: string;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    // Closing here stops a hidden page from leaving the site blocked.
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      // The close event arrives late, so ignore it if the dialog reopened.
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      className={`m-auto max-h-[90vh] w-[calc(100%-2rem)] overflow-y-auto bg-white p-6 text-[#111] shadow-2xl backdrop:bg-slate-950/55 sm:p-8 ${className}`}
    >
      {children}
    </dialog>
  );
}
