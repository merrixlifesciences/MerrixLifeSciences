import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import type { CustomPage } from "@/lib/custom-pages-shared";
import { AdminIcon } from "@/components/admin/AdminIcons";
import { ConfirmButton } from "@/components/admin/forms";
import { BTN_PRIMARY, BTN_SOFT, Badge, CARD, EmptyState, Notice, PageHeader } from "@/components/admin/ui";
import { deleteCustomPage } from "./actions";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const NOTICES: Record<string, { tone: "success" | "error"; text: string }> = {
  created: { tone: "success", text: "Page added." },
  saved: { tone: "success", text: "Changes saved." },
  deleted: { tone: "success", text: "Page deleted." },
  error: { tone: "error", text: "That did not work. Try again." },
};

const MENU_TEXT = { none: "", about: "In the About Us menu", main: "In the main menu" } as const;

export default async function CustomPagesPage({ searchParams }: { searchParams: Search }) {
  const { supabase } = await requireAdmin();
  const notice = NOTICES[one((await searchParams).notice)];

  const { data, error } = await supabase
    .from("custom_pages")
    .select("id,slug,title,status,menu,menu_label,sort_order,updated_at")
    .order("sort_order")
    .order("created_at");
  const pages = (data ?? []) as Pick<CustomPage, "id" | "slug" | "title" | "status" | "menu" | "menu_label" | "sort_order" | "updated_at">[];

  return (
    <>
      <PageHeader
        title="Custom pages"
        subtitle="Extra pages for the website, such as a new policy or a campaign. They open at their own address and can be added to the menu."
        actions={
          <Link href="/admin/custom-pages/new" className={BTN_PRIMARY}>
            <AdminIcon name="plus" className="h-4 w-4" /> Add page
          </Link>
        }
      />
      {notice && (
        <div className="mb-5">
          <Notice tone={notice.tone}>{notice.text}</Notice>
        </div>
      )}
      {error && (
        <div className="mb-5">
          <Notice tone="error">Could not load the pages. Run supabase/custom-pages.sql in the Supabase SQL editor first.</Notice>
        </div>
      )}

      <section className={`${CARD} overflow-hidden`}>
        {pages.length === 0 ? (
          <EmptyState
            icon="layout"
            title="No custom pages yet"
            text="Add a page and it gets its own address, for example /our-story."
            action={
              <Link href="/admin/custom-pages/new" className={BTN_PRIMARY}>
                <AdminIcon name="plus" className="h-4 w-4" /> Add page
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {pages.map((p) => (
              <li key={p.id} className="flex items-center gap-4 p-4 sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                  <AdminIcon name="layout" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="truncate font-semibold text-[#0f2942]">{p.title}</span>
                    <Badge tone={p.status === "published" ? "green" : "amber"}>{p.status}</Badge>
                  </p>
                  <p className="font-mono text-xs text-slate-500">/{p.slug}</p>
                  {p.menu !== "none" && (
                    <p className="mt-1 text-xs text-slate-500">
                      {MENU_TEXT[p.menu]}
                      {p.menu_label ? ` as “${p.menu_label}”` : ""}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  {p.status === "published" && (
                    <Link href={`/${p.slug}`} target="_blank" className={`${BTN_SOFT} px-3 py-2`} aria-label={`View ${p.title} on the website`}>
                      <AdminIcon name="eye" className="h-4 w-4" />
                    </Link>
                  )}
                  <Link href={`/admin/custom-pages/${p.id}`} className={`${BTN_SOFT} px-3 py-2`} aria-label={`Edit ${p.title}`}>
                    <AdminIcon name="edit" className="h-4 w-4" />
                  </Link>
                  <form action={deleteCustomPage}>
                    <input type="hidden" name="id" value={p.id} />
                    <ConfirmButton
                      message={`Delete the page "${p.title}"? It is removed from the website and the menu. This cannot be undone.`}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                      title={`Delete ${p.title}`}
                    >
                      <AdminIcon name="trash" className="h-4 w-4" />
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
