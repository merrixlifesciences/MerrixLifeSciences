import { AdminSelect } from "@/components/admin/AdminSelect";
import { ListViews } from "@/components/admin/ListViews";
import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { PRODUCT_STATUSES } from "@/lib/admin/constants";
import { formatINR } from "@/lib/admin/format";
import { isUuid } from "@/lib/admin/validate";
import type { Category } from "@/lib/admin/types";
import { AdminIcon } from "@/components/admin/AdminIcons";
import { ConfirmButton } from "@/components/admin/forms";
import { SafeImage } from "@/components/admin/SafeImage";
import {
  BTN_PRIMARY,
  BTN_SOFT,
  Badge,
  CARD,
  EmptyState,
  INPUT,
  Notice,
  PageHeader,
  PRODUCT_TONE,
  StatCard,
  TD,
  TH,
} from "@/components/admin/ui";
import { deleteProduct } from "./actions";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const NOTICES: Record<string, { tone: "success" | "error"; text: string }> = {
  created: { tone: "success", text: "Product created." },
  saved: { tone: "success", text: "Changes saved." },
  deleted: { tone: "success", text: "Product deleted." },
  error: { tone: "error", text: "That did not work. Try again." },
};

export default async function ProductsPage({ searchParams }: { searchParams: Search }) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;

  const q = one(sp.q).replace(/[^a-zA-Z0-9 _.-]/g, "").trim().slice(0, 60);
  const status = one(sp.status);
  const category = one(sp.category);
  const lowOnly = one(sp.stock) === "low";
  const notice = NOTICES[one(sp.notice)];

  let query = supabase
    .from("products")
    .select("id,code,name,status,price,stock,low_stock_threshold,featured,images,category:categories(name)")
    .order("created_at", { ascending: false })
    .limit(200);
  if ((PRODUCT_STATUSES as readonly string[]).includes(status)) query = query.eq("status", status);
  if (isUuid(category)) query = query.eq("category_id", category);
  if (q) query = query.or(`name.ilike.%${q}%,code.ilike.%${q}%`);

  const [productsRes, categoriesRes, allRes] = await Promise.all([
    query,
    supabase.from("categories").select("id,name").order("sort_order").order("name"),
    supabase.from("products").select("status,stock,low_stock_threshold").limit(5000),
  ]);
  const all = allRes.data ?? [];
  const publishedCount = all.filter((p) => p.status === "published").length;
  const draftCount = all.filter((p) => p.status === "draft").length;
  const lowCount = all.filter((p) => p.stock <= p.low_stock_threshold).length;

  let products = productsRes.data ?? [];
  if (lowOnly) products = products.filter((p) => p.stock <= p.low_stock_threshold);
  const categories = (categoriesRes.data ?? []) as Pick<Category, "id" | "name">[];
  const filtered = !!(q || status || category || lowOnly);

  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Everything you sell and show on the website."
        actions={
          <Link href="/admin/products/new" className={BTN_PRIMARY}>
            <AdminIcon name="plus" className="h-4 w-4" /> Add product
          </Link>
        }
      />

      {notice && (
        <div className="mb-5">
          <Notice tone={notice.tone}>{notice.text}</Notice>
        </div>
      )}
      {productsRes.error && (
        <div className="mb-5">
          <Notice tone="error">Could not load products. Check that you ran supabase/schema.sql.</Notice>
        </div>
      )}

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="All products" value={String(all.length)} icon="box" tone="navy" href="/admin/products" />
        <StatCard label="Published" value={String(publishedCount)} hint="Visible on the website" icon="check" tone="green" href="/admin/products?status=published" />
        <StatCard label="Drafts" value={String(draftCount)} hint="Not on the website yet" icon="edit" tone="violet" href="/admin/products?status=draft" />
        <StatCard label="Low or out of stock" value={String(lowCount)} icon="alert" tone="orange" href="/admin/products?stock=low" />
      </div>

      <form method="get" className={`${CARD} mb-5 grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_180px_200px_150px_auto]`}>
        <input name="q" defaultValue={q} placeholder="Search name or code" aria-label="Search products" className={`${INPUT} mt-0`} />
        <AdminSelect name="status" defaultValue={status} aria-label="Status" className={`${INPUT} mt-0`}>
          <option value="">All statuses</option>
          {PRODUCT_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </AdminSelect>
        <AdminSelect name="category" defaultValue={category} aria-label="Category" className={`${INPUT} mt-0`}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </AdminSelect>
        <AdminSelect name="stock" defaultValue={lowOnly ? "low" : ""} aria-label="Stock" className={`${INPUT} mt-0`}>
          <option value="">Any stock</option>
          <option value="low">Low or out</option>
        </AdminSelect>
        <div className="flex gap-2">
          <button type="submit" className={`${BTN_PRIMARY} flex-1`}>
            <AdminIcon name="search" className="h-4 w-4" /> Filter
          </button>
          {filtered && (
            <Link href="/admin/products" className={BTN_SOFT}>Clear</Link>
          )}
        </div>
      </form>

      <section className={`${CARD} overflow-hidden`}>
        {products.length === 0 ? (
          <EmptyState
            icon="box"
            title={filtered ? "No products match" : "No products yet"}
            text={filtered ? "Try a different search or clear the filters." : "Add your first product to get started."}
            action={!filtered && <Link href="/admin/products/new" className={BTN_PRIMARY}>Add product</Link>}
          />
        ) : (
          <ListViews
            grid={
          <ul className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => {
              const img = (p.images as { url: string }[])[0]?.url;
              const low = p.stock <= p.low_stock_threshold;
              const cat = p.category as unknown as { name: string } | null;
              return (
                <li key={p.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-slate-400">
                      {img ? (
                        <SafeImage src={img} width={64} height={64} className="h-full w-full object-cover" />
                      ) : (
                        <AdminIcon name="image" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-[#0f2942]">{p.name}</span>
                      <span className="block font-mono text-xs text-slate-500">{p.code.toUpperCase()}</span>
                      <span className="block text-xs text-slate-500">{cat?.name ?? "—"}</span>
                    </span>
                  </Link>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge tone={p.stock === 0 ? "red" : low ? "amber" : "green"}>
                      {p.stock === 0 ? "Out of stock" : `${p.stock} in stock`}
                    </Badge>
                    <Badge tone={PRODUCT_TONE[p.status]}>{p.status}</Badge>
                    {p.price == null ? (
                      <span className="ml-auto text-xs text-slate-400">No price</span>
                    ) : (
                      <span className="ml-auto text-sm font-semibold text-[#0f2942]">{formatINR(p.price)}</span>
                    )}
                  </div>
                  <div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-3">
                    <Link href={`/admin/products/${p.id}`} className={`${BTN_SOFT} px-3 py-2`} aria-label={`Edit ${p.name}`}>
                      <AdminIcon name="edit" className="h-4 w-4" />
                      Edit
                    </Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton
                        message={`Delete "${p.name}"? Its photos are deleted too. Past orders keep the name. This cannot be undone.`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                        title={`Delete ${p.name}`}
                      >
                        <AdminIcon name="trash" className="h-4 w-4" />
                        Delete
                      </ConfirmButton>
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>
            }
            table={
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px]">
              <thead className="border-b border-slate-100 bg-slate-50/70">
                <tr>
                  <th className={TH}>Product</th>
                  <th className={TH}>Category</th>
                  <th className={TH}>Price</th>
                  <th className={TH}>Stock</th>
                  <th className={TH}>Status</th>
                  <th className={`${TH} text-right`}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => {
                  const img = (p.images as { url: string }[])[0]?.url;
                  const low = p.stock <= p.low_stock_threshold;
                  const cat = p.category as unknown as { name: string } | null;
                  return (
                    <tr key={p.id} className="transition hover:bg-slate-50/70">
                      <td className={`${TD} w-full max-w-0`}>
                        <Link href={`/admin/products/${p.id}`} title={p.name} className="flex items-center gap-3">
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-slate-400">
                            {img ? (
                              <SafeImage src={img} width={48} height={48} className="h-full w-full object-cover" />
                            ) : (
                              <AdminIcon name="image" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5 font-semibold text-[#0f2942] hover:text-[#c9510c]">
                              <span className="truncate">{p.name}</span>
                              {p.featured && <AdminIcon name="star" className="h-3.5 w-3.5 shrink-0 text-amber-500" />}
                            </span>
                            <span className="block truncate font-mono text-xs text-slate-500">{p.code.toUpperCase()}</span>
                          </span>
                        </Link>
                      </td>
                      <td className={`${TD} whitespace-nowrap`}>{cat?.name ?? "—"}</td>
                      <td className={`${TD} whitespace-nowrap font-medium`}>{formatINR(p.price)}</td>
                      <td className={`${TD} whitespace-nowrap`}>
                        <Badge tone={p.stock === 0 ? "red" : low ? "amber" : "green"}>
                          {p.stock === 0 ? "Out of stock" : `${p.stock} in stock`}
                        </Badge>
                      </td>
                      <td className={`${TD} whitespace-nowrap`}>
                        <Badge tone={PRODUCT_TONE[p.status]}>{p.status}</Badge>
                      </td>
                      <td className={`${TD} text-right`}>
                        <div className="flex justify-end gap-2">
                          <Link href={`/admin/products/${p.id}`} className={`${BTN_SOFT} px-3 py-2`} aria-label={`Edit ${p.name}`}>
                            <AdminIcon name="edit" className="h-4 w-4" />
                          </Link>
                          <form action={deleteProduct}>
                            <input type="hidden" name="id" value={p.id} />
                            <ConfirmButton
                              message={`Delete "${p.name}"? Its photos are deleted too. Past orders keep the name. This cannot be undone.`}
                              className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                              title={`Delete ${p.name}`}
                            >
                              <AdminIcon name="trash" className="h-4 w-4" />
                            </ConfirmButton>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
            }
          />
        )}
      </section>
      {products.length >= 200 && (
        <p className="mt-3 text-center text-xs text-slate-500">Showing the latest 200. Use the search to narrow down.</p>
      )}
    </>
  );
}
