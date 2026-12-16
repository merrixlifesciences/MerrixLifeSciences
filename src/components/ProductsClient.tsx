"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ProductRecord } from "@/data/site";
import type { CatalogCategory } from "@/lib/catalog";

/** Searchable product list. The chosen category lives in the address bar. */
export function ProductsClient({
  products: catalog,
  categories,
}: {
  products: ProductRecord[];
  categories: CatalogCategory[];
}) {
  const FILTERS = [
    { id: "all", label: "All Products" },
    ...categories.map(({ id, label }) => ({ id, label })),
  ];
  const requested = useSearchParams().get("category");
  const active = FILTERS.find((f) => f.id === requested)?.id ?? "all";
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const products = catalog.filter(
    (item) =>
      (active === "all" || item.category === active) &&
      (!q ||
        [
          item.name,
          item.id,
          item.categoryLabel,
          item.dosageForm,
          item.compliance,
          item.description,
        ].some((field) => field.toLowerCase().includes(q)))
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Product categories" className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <Link
              key={filter.id}
              href={
                filter.id === "all"
                  ? "/products"
                  : `/products?category=${filter.id}`
              }
              replace
              scroll={false}
              aria-current={active === filter.id ? "true" : undefined}
              className={`rounded border px-4 py-2 text-sm transition-colors sm:text-base ${
                active === filter.id
                  ? "border-[#c9510c] bg-[#c9510c] text-white"
                  : "border-slate-300 bg-white text-[#243b53] hover:border-[#c9510c] hover:text-[#c9510c]"
              }`}
            >
              {filter.label}
            </Link>
          ))}
        </nav>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          aria-label="Search products"
          className="w-full rounded-sm border border-slate-300 bg-white px-4 py-2 text-base text-[#111] focus:border-[#c9510c] focus:outline-none focus:ring-2 focus:ring-[#c9510c]/20 lg:w-72"
        />
      </div>

      <p role="status" className="mt-4 text-sm text-[#486581]">
        Showing {products.length} of {catalog.length} products
      </p>

      {products.length === 0 ? (
        <p className="mt-6 bg-white p-10 text-center text-base">
          No matching products. Try another search or category.
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="group relative flex flex-col bg-white p-4 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
                <Image
                  src={
                    product.image ??
                    categories.find((c) => c.id === product.category)?.image ??
                    "/images/products-hero.jpg"
                  }
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="scale-[1.06] object-cover"
                />
              </div>
              <p className="mt-4 text-sm text-[#486581]">
                {product.categoryLabel}
              </p>
              <h3 className="mt-1 text-xl font-bold leading-snug text-[#b04508] group-hover:underline">
                {/* The link covers the whole card. */}
                <Link
                  href={`/products/${product.id}`}
                  className="after:absolute after:inset-0"
                >
                  {product.name}
                </Link>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#111]">
                {product.description}
              </p>
              <dl className="mt-4 space-y-1 text-sm text-[#222]">
                {[
                  ["Dosage form", product.dosageForm],
                  ["Pack size", product.packSize],
                  ["Standard", product.compliance],
                ].filter(([, value]) => value).map(([term, value]) => (
                  <div key={term} className="flex gap-2">
                    <dt className="shrink-0 font-bold">{term}:</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto pt-5">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="relative z-10 inline-block rounded bg-[#c9510c] px-4 py-2 text-sm text-white transition-colors hover:bg-[#a84308]"
                >
                  Request Quote
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
