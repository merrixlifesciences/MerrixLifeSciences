"use client";

import React, { useEffect, useRef, useState } from "react";

export type SelectOption = { id: string; label: string; count?: number };

/**
 * A drop-down in the website's colours. The browser's own list cannot be styled,
 * so this is a button with a list under it (Tab, arrows and Escape work).
 */
export function ThemeSelect({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  /** Read out by screen readers, for example "Category". */
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (id: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const current = options.find((o) => o.id === value) ?? options[0];

  // A tap or click anywhere else closes the list.
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!open) {
      setOpen(true);
      return;
    }
    const items = Array.from(box.current?.querySelectorAll<HTMLButtonElement>("li button") ?? []);
    const at = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(at + step + items.length) % items.length]?.focus();
  };

  return (
    <div
      ref={box}
      className={`relative ${className}`}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        // Tabbing out closes it too.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${current?.label ?? ""}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border bg-white px-3 py-2.5 text-left text-base text-[#0f2942] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9510c]/30 ${
          open ? "border-[#c9510c]" : "border-slate-300 hover:border-[#c9510c]"
        }`}
      >
        <span className="truncate">{current?.label}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`h-4 w-4 shrink-0 text-[#c9510c] transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-72 min-w-[220px] overflow-y-auto rounded-xl border border-slate-200 border-t-4 border-t-[#c9510c] bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(15,41,66,0.45)]">
          {options.map((option) => {
            const selected = option.id === current?.id;
            return (
              <li key={option.id}>
                <button
                  type="button"
                  aria-current={selected ? "true" : undefined}
                  onClick={() => {
                    onChange(option.id);
                    close();
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-base transition-colors focus:outline-none ${
                    selected
                      ? "bg-[#c9510c] font-semibold text-white"
                      : "text-[#243b53] hover:bg-[#fff1e6] hover:text-[#c9510c] focus-visible:bg-[#fff1e6] focus-visible:text-[#c9510c]"
                  }`}
                >
                  <span className="min-w-0 break-words">{option.label}</span>
                  {option.count !== undefined && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        selected ? "bg-white/20 text-white" : "bg-slate-100 text-[#486581]"
                      }`}
                    >
                      {option.count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
