import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content/load";
import { social } from "@/lib/content/social";
import { isSampleNews } from "@/lib/content/sample-news";
import { Breadcrumbs } from "@/components/JsonLd";
import { NewsCard } from "@/components/NewsCard";
import { CentredHeading } from "@/components/CentredHeading";
import { CheckCircleIcon } from "@/components/Icons";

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
  const [news, company] = await Promise.all([getContent("insights"), getContent("company")]);
  const item = news.items.find((entry) => entry.slug === slug);

  if (!item) {
    return { title: "Press Release Not Found" };
  }

  return {
    title: { absolute: item.title },
    description: item.summary,
    // Placeholder announcements are kept out of search results.
    robots: isSampleNews(item) ? { index: false, follow: true } : undefined,
    ...social({
      path: `/news/${item.slug}`,
      title: item.title,
      description: item.summary,
      siteName: company.name,
      image: item.image,
      type: "article",
    }),
  };
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const [news, words] = await Promise.all([getContent("insights"), getContent("newsWords")]);
  const { slug } = await params;
  const item = news.items.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const others = news.items.filter((entry) => entry.slug !== item.slug).slice(0, 3);
  const paragraphs = item.fullText.split(/\n\s*\n/).filter((p) => p.trim());
  // Saved posts may not have every part, and empty rows are skipped.
  const points = (item.points ?? []).filter(Boolean);
  const gallery = (item.gallery ?? []).filter((photo) => photo.image);
  const facts = [
    { label: words.dateLabel, value: item.date },
    { label: words.categoryLabel, value: item.tag },
    ...(item.facts ?? []),
  ].filter((row) => row.label && row.value);

  return (
    <>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: item.title, path: `/news/${item.slug}` },
        ]}
      />
      <article>
        <header className="bg-[#f7f4f2]">
          <div className="mx-auto max-w-[1188px] px-4 pb-10 sm:px-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 py-4 text-sm text-[#486581]">
              <Link href="/" className="hover:text-[#c9510c]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-[#b04508]">
                {item.title}
              </span>
            </nav>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#486581]">
              {item.tag && (
                <span className="rounded-full bg-[#c9510c] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {item.tag}
                </span>
              )}
              <span>{item.date}</span>
            </div>
            <h1 className="mt-4 max-w-4xl text-[clamp(28px,3.6vw,48px)] font-extrabold leading-tight text-[#0f2942]">
              {item.title}
            </h1>
            {item.summary && (
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#334e68]">{item.summary}</p>
            )}
          </div>
        </header>

        <div className="mx-auto grid max-w-[1188px] grid-cols-1 items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            {item.image && (
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-[0_18px_40px_-24px_rgba(15,41,66,0.5)]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 100vw, 820px"
                  className="object-cover"
                />
              </div>
            )}

            {points.length > 0 && (
              <div className="mt-8 rounded-2xl border border-orange-200 bg-[#fff8f2] p-5 sm:p-6">
                <h2 className="text-lg font-bold text-[#0f2942]">{words.highlightsTitle}</h2>
                <ul className="mt-3 space-y-2.5">
                  {points.map((point, i) => (
                    <li key={i} className="flex gap-2.5 text-base text-[#111]">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#c9510c]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className={`mt-6 whitespace-pre-line leading-relaxed text-[#1f2d3d] ${i === 0 ? "text-lg" : "text-base"}`}
              >
                {paragraph}
              </p>
            ))}

            {item.quote && (
              <figure className="mt-8 border-l-4 border-[#c9510c] bg-[#f7f4f2] px-6 py-5">
                <blockquote className="text-xl font-semibold leading-snug text-[#0f2942]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                {item.quoteBy && <figcaption className="mt-3 text-sm text-[#486581]">— {item.quoteBy}</figcaption>}
              </figure>
            )}

            {gallery.length > 0 && (
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
                {gallery.map((photo, i) => (
                  <li key={i}>
                    <figure>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                        <Image
                          src={photo.image}
                          alt={photo.caption}
                          fill
                          sizes="(max-width: 1023px) 50vw, 400px"
                          className="object-cover"
                        />
                      </div>
                      {photo.caption && <figcaption className="mt-2 text-sm text-[#486581]">{photo.caption}</figcaption>}
                    </figure>
                  </li>
                ))}
              </ul>
            )}

            {item.buttonLabel && (
              <Link
                href={item.buttonHref || "/contact"}
                className="mt-8 inline-block rounded-lg bg-[#c9510c] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#a84308]"
              >
                {item.buttonLabel}
              </Link>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20">
            {facts.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-bold text-[#0f2942]">{words.glanceTitle}</h2>
                <dl className="mt-3 divide-y divide-slate-200">
                  {facts.map((row, i) => (
                    <div key={i} className="py-3">
                      <dt className="text-xs uppercase tracking-wide text-[#486581]">{row.label}</dt>
                      <dd className="mt-0.5 text-base font-semibold text-[#0f2942]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {news.contactTitle && (
              <div className="rounded-2xl bg-gradient-to-br from-[#16395c] to-[#0b2036] p-6 text-white">
                <h2 className="text-lg font-bold">{news.contactTitle}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">{news.contactText}</p>
                {news.contactButton && (
                  <Link
                    href={news.contactHref || "/contact"}
                    className="mt-5 inline-block rounded-lg bg-[#c9510c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a84308]"
                  >
                    {news.contactButton}
                  </Link>
                )}
              </div>
            )}
          </aside>
        </div>
      </article>

      {others.length > 0 && (
        <section className="bg-[#f2f2f2] py-14">
          <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
            <div className="text-center">
              <CentredHeading>{news.moreTitle}</CentredHeading>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {others.map((entry) => (
                <NewsCard key={entry.slug} item={entry} />
              ))}
            </div>
          </div>
        </section>
      )}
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
