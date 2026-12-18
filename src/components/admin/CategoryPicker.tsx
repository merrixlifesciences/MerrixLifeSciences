"use client";

import React, { useState } from "react";
import { AdminIcon } from "./AdminIcons";
import { INPUT } from "./ui";

/**
 * Pick any number of categories from a long list. A search box narrows the list, the chosen ones
 * sit on top as chips that can be removed, and the list scrolls by itself. Each chosen category is
 * sent with the form under `name`.
 */
export function CategoryPicker({
  name,
  options,
  initial,
}: {
  name: string;
  options: { id: string; name: string }[];
  initial: string[];
}) {
  const [selected, setSelected] = useState<string[]>(() => initial.filter((id) => options.some((o) => o.id === id)));
  const [query, setQuery] = useState("");

  const toggle = (id: string) =>
    setSelected((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
  const q = query.trim().toLowerCase();
  const shown = options.filter((o) => !q || o.name.toLowerCase().includes(q));
  const chosen = options.filter((o) => selected.includes(o.id));

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3">
      {selected.map((id) => (
        <input key={id} type="hidden" name={name} value={id} />
      ))}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="relative block flex-1">
          <span className="sr-only">Search categories</span>
          <AdminIcon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              // Enter in the search box must not save the whole product form.
              if (e.key === "Enter") e.preventDefault();
            }}
            placeholder="Search categories"
            className={`${INPUT} !mt-0 pl-9`}
          />
        </label>
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500 sm:justify-end">
          <span>
            <strong className="text-[#0f2942]">{selected.length}</strong> of {options.length} chosen
          </span>
          {selected.length > 0 && (
            <button type="button" onClick={() => setSelected([])} className="cursor-pointer font-semibold text-[#c9510c] hover:underline">
              Clear
            </button>
          )}
        </div>
      </div>

      {chosen.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Chosen categories">
          {chosen.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => toggle(o.id)}
                aria-label={`Remove ${o.name}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#c9510c] py-1 pl-3 pr-2 text-xs font-semibold text-white transition hover:bg-[#a84308]"
              >
                {o.name}
                <AdminIcon name="close" className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-3 grid max-h-52 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((o) => {
          const on = selected.includes(o.id);
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(o.id)}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c9510c]/20 ${
                  on
                    ? "border-[#c9510c] bg-[#fff1e6] font-semibold text-[#b04508]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#c9510c]/50 hover:bg-[#fff8f3]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    on ? "border-[#c9510c] bg-[#c9510c] text-white" : "border-slate-300 bg-white text-transparent"
                  }`}
                >
                  <AdminIcon name="check" className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 truncate">{o.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className="mt-3 text-center text-sm text-slate-500">No category matches “{query}”.</p>}
    </div>
  );
}
