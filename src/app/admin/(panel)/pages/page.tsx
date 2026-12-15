import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { CARD, Notice, PageHeader } from "@/components/admin/ui";
import { PAGES } from "@/lib/content/schema";
import { sectionsOfPage } from "@/lib/content/sections";

export const metadata = { title: "Website pages" };

export default async function PagesIndex() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("site_content").select("key");
  const saved = new Set((data ?? []).map((r) => r.key as string));

  return (
    <>
      <PageHeader
        title="Website pages"
        subtitle="Pick a page, then open any section to change its text, links and photos."
      />

      {error && (
        <div className="mb-5">
          <Notice tone="warn">
            The content table is not ready. Run <b>supabase/content.sql</b> once in the Supabase SQL Editor.
          </Notice>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {PAGES.map((page) => {
          const sections = sectionsOfPage(page.slug);
          if (sections.length === 0) return null;
          const edited = sections.filter((s) => saved.has(s.key)).length;
          return (
            <Link
              key={page.slug}
              href={`/admin/pages/${page.slug}`}
              className={`${CARD} group block p-5 transition hover:-translate-y-0.5 hover:border-[#c9510c]/40`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-[#0f2942] group-hover:text-[#c9510c]">{page.label}</h2>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                  {sections.length} {sections.length === 1 ? "section" : "sections"}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-500">{page.text}</p>
              <p className="mt-3 flex items-center justify-between text-xs font-semibold">
                <span className="text-[#c9510c]">Manage</span>
                {edited > 0 && <span className="text-emerald-700">{edited} edited</span>}
              </p>
            </Link>
          );
        })}
      </div>

      <p className="mt-8 text-sm text-slate-500">
        Products, categories, orders and the photo library have their own pages in the menu on the left.
      </p>
    </>
  );
}
