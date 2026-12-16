import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ProductGallery } from "@/components/ProductGallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ProductRecord } from "@/data/site";
import { getContent } from "@/lib/content/load";
import { social } from "@/lib/content/social";
import { Breadcrumbs } from "@/components/JsonLd";
import { whatsappUrl as buildWhatsappUrl } from "@/lib/content/helpers";
import { CentredHeading } from "@/components/CentredHeading";
import { CheckCircleIcon } from "@/components/Icons";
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

  const { name: siteName } = await getContent("company");
  const description = `${product.name} (${product.dosageForm}, ${product.packSize}) — ${product.description}`;
  return {
    title: product.name,
    description,
    ...social({
      path: `/products/${encodeURIComponent(product.id)}`,
      title: `${product.name} | ${siteName}`,
      description,
      siteName,
      image: product.images?.[0] ?? product.image,
    }),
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
  ].slice(0, 4);

  const [COMPANY, words] = await Promise.all([getContent("company"), getContent("productWords")]);
  const whatsappUrl = buildWhatsappUrl(
    COMPANY.phone,
    `Hello Merrix Life Sciences, I would like details and pricing for ${product.name} (${product.id.toUpperCase()}).`
  );

  const details = [
    [words.codeLabel, product.id.toUpperCase()],
    [words.categoryLabel, product.categoryLabel],
    [words.formLabel, product.dosageForm],
    [words.packLabel, product.packSize],
    [words.standardLabel, product.compliance],
    ...(product.extraDetails ?? []).map((d) => [d.label, d.value]),
  ].filter(([, value]) => value);
  const sizes = product.sizes ?? [];
  const highlights = product.highlights ?? [];

  const categoryHref = `/products?category=${product.category}#catalog`;
  // What is in the medicine matters most, so it gets its own box near the top.
  const composition = (product.extraDetails ?? []).find((d) => d.label.toLowerCase() === "composition")?.value;
  const facts = [
    [words.formLabel, product.dosageForm],
    [words.packLabel, product.packSize],
    [words.standardLabel, product.compliance],
  ].filter(([, value]) => value);

  return (
    <>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${encodeURIComponent(product.id)}` },
        ]}
      />
      <div className="bg-[#f7f4f2]">
        <div className="mx-auto max-w-[1188px] px-4 pb-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 py-4 text-sm text-[#486581]">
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

          {/* 1. Photos beside the introduction; the photos stay in view while reading. */}
          <section className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-10">
            <div className="min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-18px_rgba(15,41,66,0.35)] ring-1 ring-slate-100 md:sticky md:top-20">
              {product.images?.length ? (
                <ProductGallery key={product.id} images={product.images} name={product.name} />
              ) : (
                // No photo of its own yet: the category's photo fills the space.
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photoOf(product, categories)}
                    alt=""
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 768px) 100vw, 580px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            <div className="min-w-0">
              <Link
                href={categoryHref}
                className="inline-block rounded-full bg-[#fff1e6] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#b04508] hover:bg-[#fde3cf]"
              >
                {product.categoryLabel}
              </Link>
              <h1 className="mt-3 text-[clamp(26px,3vw,40px)] font-extrabold leading-tight text-[#0f2942]">
                {product.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#334e68]">{product.description}</p>

              {composition && (
                <div className="mt-5 rounded-xl border-l-4 border-[#c9510c] bg-white px-4 py-3 shadow-[0_6px_18px_-12px_rgba(15,41,66,0.4)]">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#486581]">{words.compositionLabel}</p>
                  <p className="mt-1 text-base font-semibold text-[#0f2942]">{composition}</p>
                </div>
              )}

              {facts.length > 0 && (
                <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {facts.map(([term, value]) => (
                    <div key={term} className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                      <dt className="text-xs text-[#486581]">{term}</dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#0f2942]">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {highlights.length > 0 && (
                <ul className="mt-5 space-y-2.5 text-base text-[#111]">
                  {highlights.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#c9510c]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sizes.length > 0 && (
                <div className="mt-5">
                  <p className="text-sm font-bold text-[#486581]">{words.sizesLabel}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <li
                        key={size}
                        className="rounded-lg border-2 border-[#c9510c]/40 bg-white px-4 py-1.5 text-sm font-semibold text-[#b04508]"
                      >
                        {size}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="rounded-lg bg-[#c9510c] px-5 py-3 text-center text-base font-semibold text-white shadow-[0_12px_24px_-12px_rgba(201,81,12,0.8)] transition-colors hover:bg-[#a84308]"
                >
                  {words.quoteButton}
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border-2 border-[#128c4b] bg-white px-5 py-3 text-center text-base font-semibold text-[#0f7a41] transition-colors hover:bg-[#eafaf1]"
                >
                  {words.whatsappButton}
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 2. Product details */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-[1188px] grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <h2 className="text-2xl font-bold text-[#c9510c]">{words.detailsTitle}</h2>
            <span className="mt-3 block h-px w-[70px] bg-[#c9510c]" />
            <dl className="mt-6 overflow-hidden rounded-2xl border border-slate-200 text-base text-[#111]">
              {details.map(([term, value]) => (
                <div
                  key={term}
                  className="grid grid-cols-1 gap-1 px-5 py-3.5 odd:bg-[#f7f4f2] sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="font-bold text-[#0f2942]">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="rounded-2xl bg-gradient-to-br from-[#16395c] to-[#0b2036] p-6 text-white lg:mt-[3.75rem]">
            <h3 className="text-lg font-bold">{words.helpTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              {words.helpText}
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-lg bg-[#c9510c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a84308]"
            >
              {words.helpButton}
            </Link>
          </aside>
        </div>
      </section>

      {/* 3. Related products */}
      <section className="bg-[#f2f2f2] py-14">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <div className="text-center">
            <CentredHeading>{words.relatedTitle}</CentredHeading>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <li
                key={item.id}
                className="group relative min-w-0 overflow-hidden rounded-xl bg-white shadow-[0_6px_18px_rgba(0,0,0,0.08)] ring-1 ring-slate-100 transition hover:-translate-y-1 hover:ring-[#c9510c]/40"
              >
                <div className="relative aspect-[4/3] border-b border-slate-100">
                  <Image
                    src={photoOf(item, categories)}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 290px"
                    className={item.image ? "object-contain p-1" : "object-cover"}
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#486581] sm:text-xs">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-1 line-clamp-2 break-words text-sm font-bold leading-snug text-[#0f2942] group-hover:text-[#c9510c] sm:text-base">
                    {/* The link covers the whole card. */}
                    <Link href={`/products/${item.id}`} className="after:absolute after:inset-0">
                      {item.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs text-[#486581] sm:text-sm">{item.dosageForm}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center">
            <Link href="/products#catalog" className="text-base text-[#b04508] underline">
              {words.viewAll}
            </Link>
          </p>
        </div>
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
