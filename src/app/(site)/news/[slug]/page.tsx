import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content/load";
import { NewsCard } from "@/components/NewsCard";
import { CentredHeading } from "@/components/CentredHeading";

export async function generateStaticParams() {
  const { items: LATEST_INSIGHTS } = await getContent("insights");
  // The build needs at least one entry; an unknown slug shows "not found".
  return LATEST_INSIGHTS.length ? LATEST_INSIGHTS.map((item) => ({ slug: item.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { items: LATEST_INSIGHTS } = await getContent("insights");
  const item = LATEST_INSIGHTS.find((entry) => entry.slug === slug);

  if (!item) {
    return { title: "Press Release Not Found" };
  }

  // The headlines already name the company.
  return { title: { absolute: item.title }, description: item.summary };
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { items: LATEST_INSIGHTS } = await getContent("insights");
  const { slug } = await params;
  const item = LATEST_INSIGHTS.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const others = LATEST_INSIGHTS.filter((entry) => entry.slug !== item.slug);

  return (
    <>
      <article className="bg-white px-5 pb-14 pt-4 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap gap-2 text-sm text-[#486581]"
          >
            <Link href="/" className="hover:text-[#c9510c]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#b04508]">
              {item.title}
            </span>
          </nav>

          <div className="relative mt-4 aspect-[3/2] w-full overflow-hidden bg-slate-100">
            <Image
              src={item.image}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <p className="mt-8 text-base text-[#486581]">
            {item.tag} · {item.date}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#c9510c]">
            {item.title}
          </h1>
          {item.fullText.split("\n\n").map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 text-base leading-relaxed text-[#111]"
            >
              {paragraph}
            </p>
          ))}

          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-[#c9510c] px-5 py-2.5 text-base text-white transition-colors hover:bg-[#a84308]"
          >
            Contact Our Team
          </Link>
        </div>
      </article>

      <section className="bg-[#f2f2f2] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-[800px]">
          <div className="text-center">
            <CentredHeading>More Press Releases</CentredHeading>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {others.map((entry) => (
              <NewsCard key={entry.slug} item={entry} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function NewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="min-h-[60vh] px-5 py-16 text-base sm:px-6">Loading...</p>
      }
    >
      <Article params={params} />
    </Suspense>
  );
}
