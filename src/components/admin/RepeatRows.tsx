"use client";

import React, { useState } from "react";
import { AdminIcon } from "./AdminIcons";
import { BTN_SOFT, INPUT } from "./ui";

export interface DetailRow {
  label: string;
  value: string;
}

let nextId = 1;
const withIds = <T,>(items: T[]) => items.map((item) => ({ id: nextId++, item }));

/** Reads a JSON list back out of what the form sent, so a failed save keeps the rows. */
export function readList<T>(raw: string | undefined, fallback: T[]): T[] {
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

/** A list of single text lines (sizes, key points). Sent as one JSON field. */
export function TextRows({
  name,
  initial,
  max,
  maxLength,
  placeholder,
  addLabel,
  suggestions = [],
}: {
  name: string;
  initial: string[];
  max: number;
  maxLength: number;
  placeholder: string;
  addLabel: string;
  suggestions?: string[];
}) {
  const [rows, setRows] = useState(() => withIds(initial));
  const values = rows.map((r) => r.item);

  const add = (text = "") => {
    if (rows.length >= max) return;
    setRows([...rows, ...withIds([text])]);
  };

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(values)} />
      <ul className="space-y-2">
        {rows.map((row, i) => (
          <li key={row.id} className="flex items-center gap-2">
            <input
              value={row.item}
              maxLength={maxLength}
              onChange={(e) => setRows(rows.map((r) => (r.id === row.id ? { ...r, item: e.target.value } : r)))}
              placeholder={placeholder}
              aria-label={`${addLabel} ${i + 1}`}
              className={`${INPUT} mt-0`}
            />
            <button
              type="button"
              onClick={() => setRows(rows.filter((r) => r.id !== row.id))}
              aria-label="Remove this line"
              title="Remove"
              className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <AdminIcon name="trash" className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => add()} disabled={rows.length >= max} className={`${BTN_SOFT} disabled:opacity-50`}>
          <AdminIcon name="plus" className="h-4 w-4" /> {addLabel}
        </button>
        {suggestions
          .filter((s) => !values.includes(s))
          .map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              disabled={rows.length >= max}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-[#c9510c]/50 hover:text-[#c9510c] disabled:opacity-50"
            >
              + {s}
            </button>
          ))}
      </div>
    </div>
  );
}

/** Label and value pairs for the Product Details table. Sent as one JSON field. */
export function DetailRows({
  name,
  initial,
  max,
  suggestions = [],
}: {
  name: string;
  initial: DetailRow[];
  max: number;
  suggestions?: string[];
}) {
  const [rows, setRows] = useState(() => withIds(initial));
  const values = rows.map((r) => r.item);

  const add = (label = "") => {
    if (rows.length >= max) return;
    setRows([...rows, ...withIds([{ label, value: "" }])]);
  };
  const change = (id: number, patch: Partial<DetailRow>) =>
    setRows(rows.map((r) => (r.id === id ? { ...r, item: { ...r.item, ...patch } } : r)));

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(values)} />
      <ul className="space-y-3">
        {rows.map((row, i) => (
          <li key={row.id} className="grid grid-cols-[1fr_auto] items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:grid-cols-[200px_1fr_auto]">
            <input
              value={row.item.label}
              maxLength={40}
              onChange={(e) => change(row.id, { label: e.target.value })}
              placeholder="Name, e.g. Strength"
              aria-label={`Detail ${i + 1} name`}
              className={`${INPUT} mt-0 font-semibold`}
            />
            <button
              type="button"
              onClick={() => setRows(rows.filter((r) => r.id !== row.id))}
              aria-label="Remove this detail"
              title="Remove"
              className="row-start-1 shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 sm:col-start-3"
            >
              <AdminIcon name="trash" className="h-4 w-4" />
            </button>
            <input
              value={row.item.value}
              maxLength={200}
              onChange={(e) => change(row.id, { value: e.target.value })}
              placeholder="Value, e.g. 500 mg"
              aria-label={`Detail ${i + 1} value`}
              className={`${INPUT} col-span-2 mt-0 sm:col-span-1 sm:col-start-2 sm:row-start-1`}
            />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => add()} disabled={rows.length >= max} className={`${BTN_SOFT} disabled:opacity-50`}>
          <AdminIcon name="plus" className="h-4 w-4" /> Add detail
        </button>
        {suggestions
          .filter((s) => !values.some((v) => v.label.toLowerCase() === s.toLowerCase()))
          .map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              disabled={rows.length >= max}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-[#c9510c]/50 hover:text-[#c9510c] disabled:opacity-50"
            >
              + {s}
            </button>
          ))}
      </div>
    </div>
  );
}
