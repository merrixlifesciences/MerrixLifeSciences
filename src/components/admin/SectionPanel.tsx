"use client";

import React, { useState } from "react";
import type { Field } from "@/lib/content/schema";
import { ContentEditor } from "./ContentEditor";

export interface PanelSection {
  key: string;
  title: string;
  help: string;
  fields: Field[];
  initial: Record<string, unknown>;
  edited: boolean;
}

/**
 * The sections of one website page on a single screen: the list of sections on
 * the left, the form of the chosen section on the right. A form that was opened
 * stays loaded, so text you typed is not lost when you look at another section.
 */
export function SectionPanel({ sections, defaultOpen }: { sections: PanelSection[]; defaultOpen?: string }) {
  const first = defaultOpen ?? sections[0]?.key;
  const [active, setActive] = useState(first);
  const [visited, setVisited] = useState<Set<string>>(() => new Set([first]));
  const [unsaved, setUnsaved] = useState<Record<string, boolean>>({});

  const show = (key: string) => {
    setActive(key);
    setVisited((v) => new Set(v).add(key));
  };
  const markUnsaved = (key: string, value: boolean) =>
    setUnsaved((u) => (Boolean(u[key]) === value ? u : { ...u, [key]: value }));

  return (
    <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <nav
        aria-label="Sections"
        className="flex min-w-0 gap-1.5 overflow-x-auto rounded-2xl border border-slate-200/70 bg-white p-2.5 shadow-[0_6px_20px_rgba(15,41,66,0.08)] xl:sticky xl:top-20 xl:max-h-[calc(100vh-7rem)] xl:flex-col xl:gap-1 xl:overflow-y-auto"
      >
        <div className="hidden items-center justify-between gap-2 border-b border-slate-100 px-2 pb-3 pt-1.5 xl:flex">
          <p className="text-sm font-bold uppercase tracking-wide text-[#0f2942]">Sections</p>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-[#0f2942]">
            {sections.length}
          </span>
        </div>
        {sections.map((s, i) => {
          const on = s.key === active;
          return (
            <button
              key={s.key}
              type="button"
              title={s.title}
              aria-current={on ? "true" : undefined}
              onClick={() => show(s.key)}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left text-sm font-medium transition xl:w-full ${
                on
                  ? "border-[#0f2942] bg-[#0f2942] text-white shadow-md"
                  : "border-transparent text-[#0f2942] hover:border-[#c9510c]/50 hover:bg-orange-50"
              }`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-xs font-bold ${
                  on ? "bg-gradient-to-b from-[#e8690f] to-[#c9510c] text-white" : "bg-slate-100 text-[#0f2942]"
                }`}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 whitespace-nowrap leading-snug xl:whitespace-normal">{s.title}</span>
              {unsaved[s.key] ? (
                <span title="Unsaved changes" className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />
              ) : s.edited ? (
                <span title="Edited" className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="min-w-0">
        {sections.map((s) =>
          visited.has(s.key) ? (
            <section key={s.key} className={s.key === active ? "" : "hidden"}>
              <div className="mb-3 border-l-4 border-[#c9510c] pl-4">
                <h2 className="text-2xl font-bold text-[#0f2942]">{s.title}</h2>
                <p className="text-sm text-slate-500">{s.help}</p>
              </div>
              <ContentEditor
                sectionKey={s.key}
                fields={s.fields}
                initial={s.initial}
                isCustomised={s.edited}
                inline
                onDirtyChange={(value) => markUnsaved(s.key, value)}
              />
            </section>
          ) : null
        )}
        <p className="mt-3 text-xs text-slate-500">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500 align-middle" />
          Edited
          <span className="mx-1.5 ml-4 inline-block h-2 w-2 rounded-full bg-amber-500 align-middle" />
          Unsaved changes
        </p>
      </div>
    </div>
  );
}
