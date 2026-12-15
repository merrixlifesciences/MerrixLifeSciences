import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { ENQUIRY_STATUSES } from "@/lib/admin/constants";
import { isUuid } from "@/lib/admin/validate";
import type { Enquiry } from "@/lib/admin/types";
import { EnquiryTable } from "@/components/admin/EnquiryTable";
import { CARD, EmptyState, Notice, PageHeader, StatCard } from "@/components/admin/ui";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const NOTICES: Record<string, { tone: "success" | "error"; text: string }> = {
  saved: { tone: "success", text: "Status updated." },
  deleted: { tone: "success", text: "Enquiry deleted." },
  error: { tone: "error", text: "That did not work. Try again." },
};

export default async function EnquiriesPage({ searchParams }: { searchParams: Search }) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const status = one(sp.status);
  const openId = one(sp.open);
  const notice = NOTICES[one(sp.notice)];

  let query = supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(200);
  if ((ENQUIRY_STATUSES as readonly string[]).includes(status)) query = query.eq("status", status);
  const [res, countsRes] = await Promise.all([query, supabase.from("enquiries").select("status").limit(5000)]);

  const enquiries = (res.data ?? []) as Enquiry[];
  const counts = new Map<string, number>();
  for (const e of countsRes.data ?? []) counts.set(e.status, (counts.get(e.status) ?? 0) + 1);

  const tab = (value: string, label: string, n: number) => (
    <Link
      key={label}
      href={value ? `/admin/enquiries?status=${value}` : "/admin/enquiries"}
      aria-current={status === value ? "page" : undefined}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
        status === value ? "bg-[#0f2942] text-white shadow" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
      }`}
    >
      {label}
      <span className={`rounded-full px-1.5 text-xs ${status === value ? "bg-white/20" : "bg-slate-100 text-slate-500"}`}>{n}</span>
    </Link>
  );

  return (
    <>
      <PageHeader title="Enquiries" subtitle="Messages sent from the website contact form." />
      {notice && (
        <div className="mb-5">
          <Notice tone={notice.tone}>{notice.text}</Notice>
        </div>
      )}

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="All enquiries" value={String(countsRes.data?.length ?? 0)} icon="mail" tone="navy" href="/admin/enquiries" />
        <StatCard label="New" value={String(counts.get("new") ?? 0)} hint="Waiting for a reply" icon="alert" tone="orange" href="/admin/enquiries?status=new" />
        <StatCard label="Contacted" value={String(counts.get("contacted") ?? 0)} icon="users" tone="violet" href="/admin/enquiries?status=contacted" />
        <StatCard label="Closed" value={String(counts.get("closed") ?? 0)} icon="check" tone="green" href="/admin/enquiries?status=closed" />
      </div>

      <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">
        {tab("", "all", countsRes.data?.length ?? 0)}
        {ENQUIRY_STATUSES.map((s) => tab(s, s, counts.get(s) ?? 0))}
      </div>

      {enquiries.length === 0 ? (
        <section className={CARD}>
          <EmptyState icon="mail" title="No enquiries here" text="When someone fills in the contact form on the website, it shows up here." />
        </section>
      ) : (
        <EnquiryTable enquiries={enquiries} initialOpen={isUuid(openId) ? openId : undefined} />
      )}
    </>
  );
}
