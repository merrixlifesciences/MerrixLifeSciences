"use client";

import React, { useState } from "react";
import { Modal } from "@/components/Modal";
import { ENQUIRY_STATUSES } from "@/lib/admin/constants";
import { formatDateTime } from "@/lib/admin/format";
import type { Enquiry } from "@/lib/admin/types";
import { deleteEnquiry, setEnquiryStatus } from "@/app/admin/(panel)/enquiries/actions";
import { AdminIcon } from "./AdminIcons";
import { ConfirmButton } from "./forms";
import { ViewSwitch, type ListView } from "./ListViews";
import { BTN_SOFT, Badge, CARD, ENQUIRY_TONE, TD, TH } from "./ui";

/** All enquiries as a table or as cards. "View" opens the full message in a window. */
export function EnquiryTable({ enquiries, initialOpen }: { enquiries: Enquiry[]; initialOpen?: string }) {
  const [openId, setOpenId] = useState<string | null>(initialOpen ?? null);
  const [view, setView] = useState<ListView>("table");
  const selected = enquiries.find((e) => e.id === openId);

  return (
    <>
      <ViewSwitch view={view} onChange={setView} className="mb-3" />

      {/* Cards: always on phones, and on large screens when Grid is chosen */}
      <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${view === "table" ? "md:hidden" : ""}`}>
        {enquiries.map((e) => (
          <li
            key={e.id}
            className={`rounded-2xl border bg-white p-4 shadow-sm ${
              e.status === "new" ? "border-[#c9510c]/40 bg-orange-50/40" : "border-slate-200"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#0f2942]">{e.name}</p>
                <p className="truncate text-xs text-slate-500">
                  {e.topic ?? "General"} · {formatDateTime(e.created_at)}
                </p>
              </div>
              <Badge tone={ENQUIRY_TONE[e.status]}>{e.status}</Badge>
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">{e.message}</p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-xs text-slate-500">{e.phone || e.email}</span>
              <button type="button" onClick={() => setOpenId(e.id)} className={BTN_SOFT}>
                <AdminIcon name="search" className="h-4 w-4" />
                View
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Table: large screens only, when Table is chosen */}
      <section className={`${CARD} hidden overflow-hidden ${view === "table" ? "md:block" : ""}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse">
            <thead className="border-b border-slate-100 bg-slate-50/70">
              <tr>
                <th className={TH}>Name</th>
                <th className={TH}>Topic</th>
                <th className={TH}>Email</th>
                <th className={TH}>Phone</th>
                <th className={TH}>Date</th>
                <th className={TH}>Status</th>
                <th className={`${TH} text-right`}>Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enquiries.map((e) => (
                <tr key={e.id} className={e.status === "new" ? "bg-orange-50/40" : ""}>
                  <td className={`${TD} font-semibold text-[#0f2942]`}>
                    <span className="block max-w-[180px] truncate">{e.name}</span>
                  </td>
                  <td className={TD}>
                    <span className="block max-w-[150px] truncate">{e.topic ?? "General"}</span>
                  </td>
                  <td className={TD}>
                    <span className="block max-w-[220px] truncate">{e.email}</span>
                  </td>
                  <td className={`${TD} whitespace-nowrap`}>{e.phone || "—"}</td>
                  <td className={`${TD} whitespace-nowrap text-slate-500`}>{formatDateTime(e.created_at)}</td>
                  <td className={TD}>
                    <Badge tone={ENQUIRY_TONE[e.status]}>{e.status}</Badge>
                  </td>
                  <td className={`${TD} text-right`}>
                    <button type="button" onClick={() => setOpenId(e.id)} className={BTN_SOFT}>
                      <AdminIcon name="search" className="h-4 w-4" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selected && (
        <Modal labelledBy="enquiry-title" onClose={() => setOpenId(null)} className="max-w-2xl rounded-2xl">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id="enquiry-title" className="truncate text-xl font-bold text-[#0f2942]">
                {selected.name}
              </h2>
              <p className="text-sm text-slate-500">
                {selected.topic ?? "General"} · {formatDateTime(selected.created_at)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone={ENQUIRY_TONE[selected.status]}>{selected.status}</Badge>
              <button
                type="button"
                aria-label="Close"
                title="Close"
                onClick={() => setOpenId(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <AdminIcon name="close" className="h-5 w-5" />
              </button>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</dt>
              <dd className="mt-1 break-all">
                <a href={`mailto:${selected.email}`} className="font-medium text-[#c9510c] hover:underline">
                  {selected.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</dt>
              <dd className="mt-1">
                {selected.phone ? (
                  <a
                    href={`tel:${selected.phone.replace(/[^\d+]/g, "")}`}
                    className="font-medium text-[#c9510c] hover:underline"
                  >
                    {selected.phone}
                  </a>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Company</dt>
              <dd className="mt-1 text-slate-700">{selected.company || "—"}</dd>
            </div>
          </dl>

          <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
            <p className="whitespace-pre-wrap break-words">{selected.message}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${selected.email}?subject=${encodeURIComponent("Re: your enquiry to Merrix Life Sciences")}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#d9610f] to-[#c9510c] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(201,81,12,0.7)] hover:from-[#e06a17] hover:to-[#b94a0a]"
            >
              <AdminIcon name="mail" className="h-4 w-4" /> Reply by email
            </a>
            {ENQUIRY_STATUSES.filter((s) => s !== selected.status).map((s) => (
              <form key={s} action={setEnquiryStatus}>
                <input type="hidden" name="id" value={selected.id} />
                <input type="hidden" name="status" value={s} />
                <button type="submit" className={`${BTN_SOFT} capitalize`}>
                  Mark as {s}
                </button>
              </form>
            ))}
            <form action={deleteEnquiry} className="ml-auto">
              <input type="hidden" name="id" value={selected.id} />
              <ConfirmButton message="Delete this enquiry? This cannot be undone.">
                <AdminIcon name="trash" className="h-4 w-4" /> Delete
              </ConfirmButton>
            </form>
          </div>
        </Modal>
      )}
    </>
  );
}
