"use client";

import React, { isValidElement, useEffect, useRef, useState } from "react";

type Option = { value: string; label: string; disabled: boolean; className?: string };

/** Plain text of an <option>'s children (they can be several pieces, e.g. a name and a code). */
function textOf(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return textOf((node.props as { children?: React.ReactNode }).children);
  return "";
}

function readOptions(children: React.ReactNode): Option[] {
  const out: Option[] = [];
  for (const child of React.Children.toArray(children)) {
    if (!isValidElement(child) || child.type !== "option") continue;
    const props = child.props as { value?: string | number; children?: React.ReactNode; disabled?: boolean; className?: string };
    const label = textOf(props.children).replace(/\s+/g, " ").trim();
    out.push({ value: props.value != null ? String(props.value) : label, label, disabled: !!props.disabled, className: props.className });
  }
  return out;
}

/**
 * A drop-down in the admin panel's colours, used in place of the browser's <select>
 * (whose list cannot be styled). Give it <option> children like a normal select.
 * With a `name` it sends its value with the form; with `value` + `onChange` it is controlled.
 * Tab, arrow keys, Enter and Escape work.
 */
export function AdminSelect({
  name,
  id,
  value: controlled,
  defaultValue,
  onChange,
  children,
  className = "",
  "aria-label": ariaLabel,
}: {
  name?: string;
  id?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  children: React.ReactNode;
  /** Style of the closed box, for example the shared INPUT class. */
  className?: string;
  "aria-label"?: string;
}) {
  const options = readOptions(children);
  const initial = defaultValue ?? options[0]?.value ?? "";

  // Remember what was picked, but start again if the form hands us a new default (after a failed save).
  const [picked, setPicked] = useState({ base: initial, value: initial });
  const value = controlled ?? (picked.base === initial ? picked.value : initial);

  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  // A click anywhere else closes the list; the chosen item is scrolled into view when it opens.
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    box.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  const choose = (next: string) => {
    setPicked({ base: initial, value: next });
    onChange?.(next);
    close();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!open) {
      setOpen(true);
      return;
    }
    const items = Array.from(box.current?.querySelectorAll<HTMLButtonElement>("li button:not(:disabled)") ?? []);
    const at = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = at === -1 ? (step === 1 ? 0 : items.length - 1) : (at + step + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div
      ref={box}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        // Tabbing out closes it too.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={button}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen(!open)}
        className={`flex cursor-pointer items-center justify-between gap-3 text-left ${className} ${
          open ? "!border-[#c9510c] !ring-4 !ring-[#c9510c]/15" : ""
        }`}
      >
        <span className="truncate">{current?.label || "\u00a0"}</span>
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
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-1 max-h-64 min-w-[10rem] overflow-y-auto rounded-xl border border-slate-200 border-t-[3px] border-t-[#c9510c] bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(15,41,66,0.45)]"
        >
          {options.map((option) => {
            const selected = option.value === current?.value;
            return (
              <li key={option.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  disabled={option.disabled}
                  onClick={() => choose(option.value)}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition-colors ${option.className ?? ""} focus:outline-none ${
                    option.disabled
                      ? "cursor-not-allowed text-slate-400"
                      : selected
                        ? "cursor-pointer bg-[#c9510c] font-semibold text-white"
                        : "cursor-pointer text-slate-700 hover:bg-[#fff1e6] hover:text-[#c9510c] focus-visible:bg-[#fff1e6] focus-visible:text-[#c9510c]"
                  }`}
                >
                  <span className="min-w-0 break-words">{option.label || "\u00a0"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
