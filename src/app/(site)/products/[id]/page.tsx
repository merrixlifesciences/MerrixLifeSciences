import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ProductRecord } from "@/data/site";
import { getContent } from "@/lib/content/load";
import { whatsappUrl as buildWhatsappUrl } from "@/lib/content/helpers";
import { CentredHeading } from "@/components/CentredHeading";
import { getCatalog, type CatalogCategory } from "@/lib/catalog";

const DEFAULT_IMAGE = "/images/products-hero.jpg";

/** The product's own photo, else its category photo. */
const photoOf = (product: ProductRecord, categories: CatalogCategory[]) =>
  product.image ??
  categories.find((item) => item.id === product.category)?.image ??
  DEFAULT_IMAGE;

export async function generateStaticParams() {
  const { products } = await getCatalog();
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { products } = await getCatalog();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: `${product.name} (${product.dosageForm}, ${product.packSize}) — ${product.description}`,
  };
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { products, categories } = await getCatalog();
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  // Same category first, then the rest.
  const related = [
    ...products.filter(
      (p) => p.category === product.category && p.id !== product.id
    ),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 3);

  const COMPANY = await getContent("company");
  const whatsappUrl = buildWhatsappUrl(
    COMPANY.phone,
    `Hello Merrix Life Sciences, I would like details and pricing for ${product.name} (${product.id.toUpperCase()}).`
  );

  const details = [
    ["Product code", product.id.toUpperCase()],
    ["Category", product.categoryLabel],
    ["Dosage form", product.dosageForm],
    ["Pack size", product.packSize],
    ["Standard", product.compliance],
    ...(product.extraDetails ?? []).map((d) => [d.label, d.value]),
  ].filter(([, value]) => value);
  const sizes = product.sizes ?? [];
  const highlights = product.highlights ?? [];

  const categoryHref = `/products?category=${product.category}#catalog`;

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap gap-2 bg-white px-5 py-4 text-sm text-[#486581] sm:px-[4.7vw]"
      >
        <Link href="/products" className="hover:text-[#c9510c]">
          Products
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={categoryHref} className="hover:text-[#c9510c]">
          {product.categoryLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-[#b04508]">
          {product.name}
        </span>
      </nav>

      {/* 1. Photo and introduction, side by side */}
      <section className="grid grid-cols-1 bg-[#f4efec] md:grid-cols-2">
        <div className={`relative min-h-[240px] md:min-h-[420px] ${product.image ? "bg-white" : ""}`}>
          <Image
            src={photoOf(product, categories)}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 50vw"
            className={product.image ? "object-contain" : "object-cover"}
          />
        </div>
        <div className="flex flex-col items-start justify-center px-5 py-10 sm:px-[4.7vw]">
          <p className="text-base text-[#486581]">{product.categoryLabel}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#c9510c]">
            {product.name}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#111]">
            {product.description}
          </p>
          {highlights.length > 0 && (
            <ul className="mt-4 max-w-xl space-y-2 text-base text-[#111]">
              {highlights.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[3px] text-[#c9510c]">&#10003;</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
          {sizes.length > 0 && (
            <div className="mt-5">
              <p className="text-sm font-bold text-[#486581]">Available sizes</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <li
                    key={size}
                    className="rounded-full border border-[#c9510c]/40 bg-white px-3.5 py-1 text-sm text-[#b04508]"
                  >
                    {size}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              className="rounded bg-[#c9510c] px-5 py-2.5 text-base text-white transition-colors hover:bg-[#a84308]"
            >
              Request Quote
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[#c9510c] bg-white px-5 py-2.5 text-base text-[#b04508] transition-colors hover:bg-[#fdeee3]"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. Product details */}
      <section className="bg-white px-5 py-14 sm:px-[4.7vw]">
        <div className="text-center">
          <CentredHeading>Product Details</CentredHeading>
        </div>
        <dl className="mx-auto mt-8 max-w-3xl border-t border-slate-200 text-base text-[#111]">
          {details.map(([term, value]) => (
            <div
              key={term}
              className="grid grid-cols-1 gap-1 border-b border-slate-200 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
            >
              <dt className="font-bold">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#111]">
          Please read the product label and pack insert for storage, shelf life
          and directions for use. Need a Certificate of Analysis or other
          documents?{" "}
          <Link href="/contact" className="text-[#b04508] underline">
            Contact us
          </Link>
          .
        </p>
      </section>

      {/* 3. Related products */}
      <section className="bg-[#f2f2f2] px-5 py-14 sm:px-[4.7vw]">
        <div className="text-center">
          <CentredHeading>Related Products</CentredHeading>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li
              key={item.id}
              className="group relative bg-white p-4 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
                <Image
                  src={photoOf(item, categories)}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className={item.image ? "object-contain" : "scale-[1.06] object-cover"}
                />
              </div>
              <p className="mt-4 text-sm text-[#486581]">{item.categoryLabel}</p>
              <h3 className="mt-1 text-xl font-bold leading-snug text-[#b04508] group-hover:underline">
                {/* The link covers the whole card. */}
                <Link
                  href={`/products/${item.id}`}
                  className="after:absolute after:inset-0"
                >
                  {item.name}
                </Link>
              </h3>
              <p className="mt-2 text-base text-[#111]">{item.dosageForm}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <Link
            href="/products#catalog"
            className="text-base text-[#b04508] underline"
          >
            View all products
          </Link>
        </p>
      </section>
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="min-h-[60vh] px-5 py-16 text-base sm:px-[4.7vw]">
          Loading product...
        </p>
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}
