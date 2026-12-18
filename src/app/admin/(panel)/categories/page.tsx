import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import type { Category } from "@/lib/admin/types";
import { AdminIcon } from "@/components/admin/AdminIcons";
import { ConfirmButton } from "@/components/admin/forms";
import { SafeImage } from "@/components/admin/SafeImage";
import { BTN_PRIMARY, BTN_SOFT, Badge, CARD, EmptyState, Notice, PageHeader, StatCard } from "@/components/admin/ui";
import { deleteCategory } from "./actions";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const NOTICES: Record<string, { tone: "success" | "error"; text: string }> = {
  created: { tone: "success", text: "Category added." },
  saved: { tone: "success", text: "Changes saved." },
  deleted: { tone: "success", text: "Category deleted." },
  "in-use": { tone: "error", text: "This category still has products. Move or delete them first." },
  error: { tone: "error", text: "That did not work. Try again." },
};

export default async function CategoriesPage({ searchParams }: { searchParams: Search }) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const notice = NOTICES[one(sp.notice)];

  const [catRes, prodRes] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order").order("name"),
    supabase.from("products").select("category_id,status,extra_category_ids").limit(5000),
  ]);
  const categories = (catRes.data ?? []) as Category[];
  const counts = new Map<string, number>();
  for (const p of prodRes.data ?? []) {
    if (p.category_id) counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);
  }
  // Published products per category (main or extra), as the website lists them.
  const listed = new Map<string, number>();
  for (const p of prodRes.data ?? []) {
    if (p.status !== "published") continue;
    const ids = new Set([p.category_id, ...((p.extra_category_ids as string[] | null) ?? [])]);
    for (const id of ids) if (id) listed.set(id, (listed.get(id) ?? 0) + 1);
  }
  // "Hide while empty" categories are off the website until a published product is added.
  const isHidden = (c: Category) => !!c.hide_if_empty && (listed.get(c.id) ?? 0) === 0;
  const withProducts = categories.filter((c) => (counts.get(c.id) ?? 0) > 0).length;
  const totalProducts = prodRes.data?.length ?? 0;

  return (
    <>
      <PageHeader
        title="Categories"
        subtitle="Groups that products belong to, shown on the Products page."
        actions={
          <Link href="/admin/categories/new" className={BTN_PRIMARY}>
            <AdminIcon name="plus" className="h-4 w-4" /> Add category
          </Link>
        }
      />
      {notice && (
        <div className="mb-5">
          <Notice tone={notice.tone}>{notice.text}</Notice>
        </div>
      )}

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard label="Categories" value={String(categories.length)} icon="tag" tone="navy" />
        <StatCard label="With products" value={String(withProducts)} hint={`${categories.length - withProducts} empty`} icon="check" tone="green" />
        <StatCard label="Products in total" value={String(totalProducts)} icon="box" tone="orange" href="/admin/products" />
      </div>

      <div>
        <section className={`${CARD} overflow-hidden`}>
          {categories.length === 0 ? (
            <EmptyState
              icon="tag"
              title="No categories yet"
              text="Add your first category to start grouping products."
              action={
                <Link href="/admin/categories/new" className={BTN_PRIMARY}>
                  <AdminIcon name="plus" className="h-4 w-4" /> Add category
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {categories.map((c) => (
                <li key={c.id} className="flex items-center gap-4 p-4 sm:p-5">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-slate-400">
                    {c.image_url ? (
                      <SafeImage src={c.image_url} width={64} height={64} className="h-full w-full object-cover" />
                    ) : (
                      <AdminIcon name="tag" className="h-6 w-6" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2">
                      <span className="truncate font-semibold text-[#0f2942]">{c.name}</span>
                      {isHidden(c) ? (
                        <span title="Hidden on the website until a published product is added">
                          <Badge tone="amber">Hidden</Badge>
                        </span>
                      ) : (
                        <Badge tone="green">Visible</Badge>
                      )}
                    </p>
                    <p className="font-mono text-xs text-slate-500">/{c.slug}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {counts.get(c.id) ?? 0} product{(counts.get(c.id) ?? 0) === 1 ? "" : "s"} · order {c.sort_order}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/categories/${c.id}`} className={`${BTN_SOFT} px-3 py-2`} aria-label={`Edit ${c.name}`}>
                      <AdminIcon name="edit" className="h-4 w-4" />
                    </Link>
                    <form action={deleteCategory}>
                      <input type="hidden" name="id" value={c.id} />
                      <ConfirmButton
                        message={`Delete the category "${c.name}"? This cannot be undone.`}
                        className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                        title={`Delete ${c.name}`}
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
      </div>
    </>
  );
}
