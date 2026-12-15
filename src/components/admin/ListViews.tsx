"use client";

import React, { useState } from "react";
import { AdminIcon } from "./AdminIcons";

export type ListView = "table" | "grid";

/** The small "Table / Grid" switch. Hidden on phones, which always show cards. */
export function ViewSwitch({ view, onChange, className = "" }: { view: ListView; onChange: (v: ListView) => void; className?: string }) {
  return (
    <div className={`hidden items-center justify-end gap-2 md:flex ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">View</span>
      <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm" role="group" aria-label="Choose view">
        {(
          [
            { id: "table", label: "Table", icon: "table" },
            { id: "grid", label: "Grid", icon: "dashboard" },
          ] as const
        ).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            aria-pressed={view === o.id}
            title={`${o.label} view`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              view === o.id ? "bg-[#0f2942] text-white shadow" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <AdminIcon name={o.icon} className="h-4 w-4" />
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Shows a list as a table or as cards. Both are made on the server and passed in;
 * this only decides which one to show. Phones always get the cards.
 */
export function ListViews({ grid, table }: { grid: React.ReactNode; table: React.ReactNode }) {
  const [view, setView] = useState<ListView>("table");
  return (
    <>
      <ViewSwitch view={view} onChange={setView} className="border-b border-slate-100 px-4 py-3" />
      <div className={view === "table" ? "md:hidden" : ""}>{grid}</div>
      <div className={view === "table" ? "hidden md:block" : "hidden"}>{table}</div>
    </>
  );
}
