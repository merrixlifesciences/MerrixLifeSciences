import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCustomPages } from "@/lib/custom-pages";
import { getContent } from "@/lib/content/load";
import { social } from "@/lib/content/social";
import { Breadcrumbs } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";

/** Pages made in the admin panel (Pages in the left menu). Every other address is "not found". */
export async function generateStaticParams() {
  const pages = await getCustomPages();
  // The build needs at least one entry; an unknown address shows "not found".
  return pages.length ? pages.map((page) => ({ slug: page.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [pages, company] = await Promise.all([getCustomPages(), getContent("company")]);
  const page = pages.find((p) => p.slug === slug);
  if (!page) return { title: "Page Not Found" };

  const description = page.description || page.intro?.slice(0, 200) || "";
  return {
    title: page.title,
    description,
    ...social({
      path: `/${page.slug}`,
      title: `${page.title} | ${company.name}`,
      description,
      siteName: company.name,
      image: page.banner_url ?? undefined,
    }),
  };
}

async function CustomPageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pages = await getCustomPages();
  const page = pages.find((p) => p.slug === slug);
  if (!page) notFound();

  const paragraphs = (text: string) => text.split(/\n\s*\n/).filter((p) => p.trim());

  return (
    <>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: page.title, path: `/${page.slug}` },
        ]}
      />
      {page.banner_url && (
        <div className="relative h-[200px] bg-slate-100 sm:h-[320px] lg:h-[clamp(320px,24vw,460px)]">
          <Image src={page.banner_url} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
        </div>
      )}
      <article className="mx-auto max-w-[880px] px-4 py-14 sm:px-6 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-[#486581]">
          <Link href="/" className="hover:text-[#c9510c]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#b04508]">
            {page.title}
          </span>
        </nav>
        <h1 className="text-3xl font-bold leading-tight text-[#c9510c] sm:text-4xl">{page.title}</h1>
        {page.intro && (
          <p className="mt-6 text-lg leading-relaxed text-[#111]">
            <RichText text={page.intro} />
          </p>
        )}

        {page.sections.map((section, i) => (
          <section key={i} className="mt-10">
            {section.heading && <h2 className="text-xl font-bold text-[#0f2942]">{section.heading}</h2>}
            {paragraphs(section.text).map((p, j) => (
              <p key={j} className="mt-3 text-base leading-relaxed text-[#222]">
                <RichText text={p} />
              </p>
            ))}
            {section.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#222]">
                {section.points.map((point, j) => (
                  <li key={j}>
                    <RichText text={point} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </>
  );
}

export default function CustomPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="min-h-[60vh] px-5 py-16 text-base sm:px-6">Loading...</p>}>
      <CustomPageView params={params} />
    </Suspense>
  );
}
