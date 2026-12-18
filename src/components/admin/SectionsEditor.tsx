"use client";

import React, { useState } from "react";
import type { PageSection } from "@/lib/custom-pages-shared";
import { AdminIcon } from "./AdminIcons";
import { BTN_SOFT, INPUT, LABEL } from "./ui";

type Row = { key: number; heading: string; text: string; points: string };

let next = 0;
const toRow = (s: Partial<PageSection>): Row => ({
  key: next++,
  heading: s.heading ?? "",
  text: s.text ?? "",
  points: (s.points ?? []).join("\n"),
});

/**
 * The text of a page as sections: a heading, paragraphs and an optional bullet list each.
 * The whole list is sent with the form as JSON under `name`.
 */
export function SectionsEditor({ name, initial }: { name: string; initial: PageSection[] }) {
  const [rows, setRows] = useState<Row[]>(() => initial.map(toRow));

  const update = (key: number, patch: Partial<Row>) =>
    setRows((now) => now.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const move = (i: number, by: -1 | 1) =>
    setRows((now) => {
      const copy = [...now];
      const j = i + by;
      if (j < 0 || j >= copy.length) return now;
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  const json = JSON.stringify(
    rows.map((r) => ({ heading: r.heading, text: r.text, points: r.points.split("\n") }))
  );

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={json} />

      {rows.map((row, i) => (
        <div key={row.key} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#0f2942]">Section {i + 1}</p>
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Move up" title="Move up" disabled={i === 0} onClick={() => move(i, -1)} className="cursor-pointer rounded-lg px-2 py-1 text-slate-500 hover:bg-white disabled:cursor-default disabled:opacity-30">
                <AdminIcon name="up" className="h-4 w-4" />
              </button>
              <button type="button" aria-label="Move down" title="Move down" disabled={i === rows.length - 1} onClick={() => move(i, 1)} className="cursor-pointer rounded-lg px-2 py-1 text-slate-500 hover:bg-white disabled:cursor-default disabled:opacity-30">
                <AdminIcon name="down" className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Delete section"
                title="Delete section"
                onClick={() => {
                  if (window.confirm("Delete this section? You can still leave without saving.")) {
                    setRows((now) => now.filter((r) => r.key !== row.key));
                  }
                }}
                className="cursor-pointer rounded-lg px-2 py-1 text-red-600 hover:bg-red-50"
              >
                <AdminIcon name="trash" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-4">
            <div>
              <label className={LABEL} htmlFor={`s-h-${row.key}`}>Heading</label>
              <input id={`s-h-${row.key}`} value={row.heading} maxLength={120} onChange={(e) => update(row.key, { heading: e.target.value })} className={INPUT} placeholder="e.g. Our approach" />
            </div>
            <div>
              <label className={LABEL} htmlFor={`s-t-${row.key}`}>Text</label>
              <textarea id={`s-t-${row.key}`} value={row.text} rows={5} maxLength={6000} onChange={(e) => update(row.key, { text: e.target.value })} className={INPUT} />
              <p className="mt-1 text-xs text-slate-500">Leave a blank line between paragraphs. A link is written as [words](/products).</p>
            </div>
            <div>
              <label className={LABEL} htmlFor={`s-p-${row.key}`}>Bullet points (optional)</label>
              <textarea id={`s-p-${row.key}`} value={row.points} rows={3} onChange={(e) => update(row.key, { points: e.target.value })} className={INPUT} placeholder={"One point per line"} />
            </div>
          </div>
        </div>
      ))}

      <button type="button" className={BTN_SOFT} onClick={() => setRows((now) => [...now, toRow({})])}>
        <AdminIcon name="plus" className="h-4 w-4" />
        Add section
      </button>
    </div>
  );
}
