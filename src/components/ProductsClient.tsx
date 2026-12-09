"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCT_CATALOG, ProductRecord } from "@/data/site";

const CATEGORIES: Array<{
  id: "all" | ProductRecord["category"];
  label: string;
  image?: string;
}> = [
  { id: "all", label: "All Offerings" },
  {
    id: "pharmaceuticals",
    label: "Pharmaceuticals",
    image: "/images/cat-pharmaceuticals.jpg",
  },
  {
    id: "injectables",
    label: "Injectables",
    image: "/images/cat-injectables.jpg",
  },
  {
    id: "nutraceuticals",
    label: "Nutraceuticals",
    image: "/images/cat-nutraceuticals.jpg",
  },
  {
    id: "reagents",
    label: "Research Reagents",
    image: "/images/cat-reagents.jpg",
  },
  {
    id: "healthcare",
    label: "Healthcare Products",
    image: "/images/cat-healthcare.jpg",
  },
];

const CATEGORY_IMAGES: Record<ProductRecord["category"], string> = {
  pharmaceuticals: "/images/cat-pharmaceuticals.jpg",
  injectables: "/images/cat-injectables.jpg",
  nutraceuticals: "/images/cat-nutraceuticals.jpg",
  reagents: "/images/cat-reagents.jpg",
  healthcare: "/images/cat-healthcare.jpg",
};

export function ProductsClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const validInitial =
    CATEGORIES.find((c) => c.id === initialCat)?.id ?? "all";

  const [activeCategory, setActiveCategory] = useState<
    "all" | ProductRecord["category"]
  >(validInitial);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return PRODUCT_CATALOG.filter((item) => {
      const matchesCat =
        activeCategory === "all" || item.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.dosageForm.toLowerCase().includes(q) ||
        item.compliance.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Visual Category Quick-Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-5">
          {CATEGORIES.filter((c) => c.id !== "all").map((cat, idx, arr) => {
            const isSelected = activeCategory === cat.id;
            const count = PRODUCT_CATALOG.filter(
              (p) => p.category === cat.id
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setActiveCategory((prev) =>
                    prev === cat.id ? "all" : cat.id
                  )
                }
                className={`group flex items-center gap-3 overflow-hidden rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                  idx === arr.length - 1 ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isSelected
                    ? "border-[#0d9b8c] bg-[#e6f7f5]/70 ring-2 ring-[#0d9b8c]/20"
                    : "border-teal-900/10 bg-white merrix-card-shadow hover:border-[#0d9b8c]/45 hover:-translate-y-0.5"
                }`}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  {cat.image && (
                    <Image
                      src={cat.image}
                      alt={cat.label}
                      fill
                      sizes="64px"
                      className="object-cover scale-[1.06] transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <div
                    className={`truncate text-xs font-extrabold sm:text-[14px] ${
                      isSelected ? "text-[#0b8074]" : "text-[#0f2942]"
                    }`}
                  >
                    {cat.label}
                  </div>
                  <div className="mt-0.5 text-[12px] font-semibold text-[#627d98]">
                    {count} Formulations
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-teal-900/10 bg-[#f3fbfb] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "merrix-3d-btn bg-[#0d9b8c] text-white"
                      : "merrix-3d-btn-light bg-white text-[#243b53] border border-slate-200 hover:border-[#0d9b8c] hover:text-[#0d9b8c]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:gap-4">
            <span className="text-xs font-semibold text-[#486581] whitespace-nowrap">
              Showing {filtered.length} of {PRODUCT_CATALOG.length} products
            </span>
            <div className="relative w-full sm:w-72">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search product, dosage, standard..."
                aria-label="Search products"
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-[#0f2942] placeholder:text-slate-400 focus:border-[#0d9b8c] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-200 bg-[#fafdfd] p-12 text-center">
            <p className="text-base font-bold text-[#0f2942]">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-[#627d98]">
              Try clearing your search or selecting another product category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-[#0d9b8c] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
            {filtered.map((product) => {
              const catImage = CATEGORY_IMAGES[product.category];
              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-teal-900/10 bg-white merrix-card-shadow transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0d9b8c]/45 lg:flex-row"
                >
                  {/* Visual Panel */}
                  <div className="relative h-28 sm:h-40 w-full shrink-0 overflow-hidden bg-slate-100 lg:h-auto lg:w-44">
                    <Image
                      src={catImage}
                      alt={product.categoryLabel}
                      fill
                      sizes="(max-width: 640px) 48vw, (max-width: 1024px) 45vw, 180px"
                      className="object-cover scale-[1.06] transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-6 bg-gradient-to-l from-white to-transparent lg:block" />
                    <span className="absolute left-2 top-2 sm:left-3 sm:top-3 rounded-full bg-[#0f2942]/85 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                      {product.id}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 lg:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                        <span className="rounded-full bg-[#e6f7f5] px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[12px] font-bold uppercase tracking-wider text-[#0b8074]">
                          {product.categoryLabel}
                        </span>
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#0d9b8c]">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0d9b8c] text-white">
                            <svg
                              className="h-2.5 w-2.5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={3}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m5 12 5 5L20 7" />
                            </svg>
                          </span>
                          <span>{product.compliance}</span>
                        </span>
                      </div>

                      <h2 className="mt-2 sm:mt-3 text-sm sm:text-lg lg:text-xl font-extrabold leading-snug text-[#0f2942] transition-colors group-hover:text-[#0d9b8c]">
                        <Link
                          href={`/products/${product.id}`}
                          className="after:absolute after:inset-0 after:z-0 focus:outline-none"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="hidden sm:block mt-1.5 text-sm leading-relaxed text-[#486581]">
                        {product.description}
                      </p>

                      {/* Spec Pills */}
                      <div className="hidden sm:grid mt-4 grid-cols-2 gap-2">
                        <div className="rounded-xl bg-[#f3fbfb] px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs">
                          <span className="block text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                            Dosage Form
                          </span>
                          <span className="line-clamp-1 sm:line-clamp-none font-semibold text-[#0f2942]">
                            {product.dosageForm}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#f3fbfb] px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs">
                          <span className="block text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0d9b8c]">
                            Pack Size
                          </span>
                          <span className="line-clamp-1 sm:line-clamp-none font-semibold text-[#0f2942]">
                            {product.packSize}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 sm:mt-4 flex flex-col items-stretch gap-2 border-t border-slate-100 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:pt-3.5">
                      <span className="text-center sm:text-left text-[11.5px] sm:text-xs font-bold text-[#0f2942] underline decoration-[#0d9b8c]/40 underline-offset-4 transition-colors group-hover:text-[#0d9b8c]">
                        View Details
                      </span>
                      <Link
                        href={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="merrix-3d-btn relative z-10 inline-flex items-center justify-center rounded-full bg-[#0d9b8c] px-3 py-1.5 sm:px-4 sm:py-2 text-[11.5px] sm:text-xs font-semibold text-white hover:bg-[#0a8275]"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
