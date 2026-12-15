import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductsClient } from "@/components/ProductsClient";
import { CentredHeading } from "@/components/CentredHeading";
import { getCatalog } from "@/lib/catalog";
import { getContent } from "@/lib/content/load";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Merrix Life Sciences products: pharmaceuticals, injectables, nutraceuticals and healthcare products.",
};

export default async function ProductsPage() {
  const [{ categories, products }, hero, intro, list] = await Promise.all([
    getCatalog(),
    getContent("productsHero"),
    getContent("productsIntro"),
    getContent("productsList"),
  ]);

  return (
    <>
      {/* 1. Wide photo, no text on it */}
      <div className="relative h-[200px] bg-slate-100 sm:h-[320px] lg:h-[440px]">
        <Image
          src={hero.image}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* 2. Heading and introduction */}
      <section className="bg-white px-5 py-12 sm:px-[4.7vw]">
        <h1 className="text-center text-3xl sm:text-4xl font-bold text-[#c9510c]">
          {intro.title}
        </h1>
        <p className="mx-auto mt-5 max-w-4xl text-center text-base leading-relaxed text-[#111] sm:text-lg">
          {intro.text}
        </p>
      </section>

      {/* 3. One row per category, photo side alternating */}
      {categories.map((category, index) => (
        <section
          key={category.id}
          className="grid grid-cols-1 bg-[#f4efec] lg:grid-cols-2 lg:items-center"
        >
          {/* Same shape as the photos (2:1), so no product gets cut off. */}
          <div
            className={`relative aspect-2/1 w-full ${
              index % 2 ? "lg:order-2" : ""
            }`}
          >
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start justify-center px-5 py-10 sm:px-[4.7vw]">
            <h2 className="text-2xl font-bold text-[#c9510c]">
              {category.label}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#111]">
              {category.text}
            </p>
            <Link
              href={`/products?category=${category.id}#catalog`}
              className="mt-6 rounded bg-[#c9510c] px-5 py-2.5 text-base text-white transition-colors hover:bg-[#a84308]"
            >
              {intro.viewPrefix} {category.label}
            </Link>
          </div>
        </section>
      ))}

      {/* 4. Full product list. The id sits outside Suspense so links can find it. */}
      <section
        id="catalog"
        className="bg-[#f2f2f2] px-5 py-14 sm:px-[4.7vw]"
      >
        <div className="text-center">
          <CentredHeading>{list.title}</CentredHeading>
        </div>
        <div className="mt-8">
          <Suspense
            fallback={<p className="text-base">Loading products...</p>}
          >
            <ProductsClient products={products} categories={categories} />
          </Suspense>
        </div>
        <p className="mt-10 text-center text-base text-[#111]">
          {list.helpText}{" "}
          <Link href="/contact" className="text-[#b04508] underline">
            {list.helpLink}
          </Link>
          .
        </p>
      </section>
    </>
  );
}
