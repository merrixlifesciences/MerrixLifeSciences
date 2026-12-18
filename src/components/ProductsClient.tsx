"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { ProductRecord } from "@/data/site";
import type { CatalogCategory } from "@/lib/catalog";
import { SearchIcon } from "@/components/Icons";
import { ThemeSelect } from "@/components/ThemeSelect";
import { useContent } from "./ContentProvider";

/** Products shown at first, and added by each "Show more". */
const PAGE_SIZE = 12;

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "az", label: "Name: A to Z" },
  { id: "za", label: "Name: Z to A" },
];

const FIELD =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-[#111] focus:border-[#c9510c] focus:outline-none focus:ring-2 focus:ring-[#c9510c]/20";

/**
 * Shop-style product list: categories down the side (a drop-down on phones), so
 * any number of them fits. The chosen category lives in the address bar.
 */
export function ProductsClient({
  products: catalog,
  categories,
}: {
  products: ProductRecord[];
  categories: CatalogCategory[];
}) {
  const router = useRouter();
  const words = useContent().productWords;
  // A product sits in one category, but every injection is also listed under Injectables.
  const inCategory = (p: ProductRecord, id: string) =>
    p.category === id || (id === "injectables" && /injection/i.test(p.dosageForm));
  const FILTERS = [
    { id: "all", label: words.allProducts, count: catalog.length },
    ...categories.map(({ id, label }) => ({ id, label, count: catalog.filter((p) => inCategory(p, id)).length })),
  ];
  const requested = useSearchParams().get("category");
  const active = FILTERS.find((f) => f.id === requested)?.id ?? "all";
  const activeLabel = FILTERS.find((f) => f.id === active)?.label ?? words.allProducts;
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const hrefOf = (id: string) => (id === "all" ? "/products" : `/products?category=${id}`);

  const q = query.trim().toLowerCase();
  const matches = catalog.filter(
    (item) =>
      (active === "all" || inCategory(item, active)) &&
      (!q ||
        [
          item.name,
          item.id,
          item.categoryLabel,
          item.dosageForm,
          item.packSize,
          item.compliance,
          item.description,
        ].some((field) => field.toLowerCase().includes(q)))
  );
  const products =
    sort === "featured"
      ? matches
      : [...matches].sort((a, b) => (sort === "az" ? 1 : -1) * a.name.localeCompare(b.name));

  // A new category, search or order starts again from the first page.
  const view = `${active}|${q}|${sort}`;
  const [more, setMore] = useState({ view, count: PAGE_SIZE });
  const limit = more.view === view ? more.count : PAGE_SIZE;

  return (
    <div className="mx-auto max-w-[1500px] lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start lg:gap-7">
      {/* Categories: a list that scrolls by itself when it grows long. */}
      <aside className="sticky top-20 hidden rounded-xl bg-white p-3 shadow-[0_6px_18px_rgba(0,0,0,0.08)] lg:block">
        <h3 className="px-3 pb-2 pt-1 text-sm font-bold uppercase tracking-[0.14em] text-[#0f2942]">{words.categoriesTitle}</h3>
        <nav aria-label="Product categories">
          <ul className="max-h-[calc(100vh-11rem)] space-y-1 overflow-y-auto">
            {FILTERS.map((filter) => (
              <li key={filter.id}>
                <Link
                  href={hrefOf(filter.id)}
                  replace
                  scroll={false}
                  aria-current={active === filter.id ? "true" : undefined}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-base transition-colors ${
                    active === filter.id
                      ? "bg-[#c9510c] font-semibold text-white"
                      : "text-[#243b53] hover:bg-[#fff1e6] hover:text-[#c9510c]"
                  }`}
                >
                  <span className="min-w-0 break-words">{filter.label}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
                      active === filter.id ? "bg-white/20 text-white" : "bg-slate-100 text-[#486581]"
                    }`}
                  >
                    {filter.count}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div>
        <div className="flex flex-col gap-3 rounded-xl bg-white p-3 shadow-[0_6px_18px_rgba(0,0,0,0.08)] sm:flex-row sm:items-center">
          <label className="relative block flex-1">
            <span className="sr-only">{words.searchPlaceholder}</span>
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#486581]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={words.searchPlaceholder}
              className={`${FIELD} pl-9`}
            />
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ThemeSelect
              label="Category"
              value={active}
              options={FILTERS}
              onChange={(id) => router.replace(hrefOf(id), { scroll: false })}
              className="sm:w-60 lg:hidden"
            />
            <ThemeSelect label="Sort by" value={sort} options={SORTS} onChange={setSort} className="sm:w-48" />
          </div>
        </div>

        <p role="status" className="mt-4 text-sm text-[#486581]">
          <span className="font-semibold text-[#0f2942]">{activeLabel}</span>: {products.length}{" "}
          {products.length === 1 ? "product" : "products"}
        </p>

        {products.length === 0 ? (
          <p className="mt-4 rounded-xl bg-white p-10 text-center text-base">
            {words.noMatch}
          </p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 2xl:grid-cols-4">
            {products.slice(0, limit).map((product) => (
              <li
                key={product.id}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-[0_6px_18px_rgba(0,0,0,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-[0_18px_34px_-14px_rgba(15,41,66,0.35)] hover:ring-[#c9510c]/40"
              >
                <div className="relative aspect-[4/3] border-b border-slate-100 bg-white">
                  <Image
                    src={
                      product.image ??
                      categories.find((c) => c.id === product.category)?.image ??
                      "/images/products-hero.jpg"
                    }
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1536px) 33vw, 320px"
                    className={product.image ? "object-contain p-1" : "object-cover"}
                  />
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#486581] sm:text-xs">
                    {product.categoryLabel}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#0f2942] group-hover:text-[#c9510c] sm:text-lg">
                    {/* The link covers the whole card. */}
                    <Link href={`/products/${product.id}`} className="after:absolute after:inset-0">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs text-[#486581] sm:text-sm">
                    {[product.dosageForm, product.packSize].filter(Boolean).join(" · ")}
                  </p>
                  <div className="mt-auto pt-3">
                    <Link
                      href={`/contact?product=${encodeURIComponent(product.name)}`}
                      className="relative z-10 block rounded-lg bg-[#c9510c] px-3 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-[#a84308]"
                    >
                      {words.quoteButton}
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {products.length > limit && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setMore({ view, count: limit + PAGE_SIZE })}
              className="cursor-pointer rounded-lg border border-[#c9510c] bg-white px-6 py-2.5 text-base font-semibold text-[#c9510c] transition-colors hover:bg-[#c9510c] hover:text-white"
            >
              {words.showMore} ({products.length - limit})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
