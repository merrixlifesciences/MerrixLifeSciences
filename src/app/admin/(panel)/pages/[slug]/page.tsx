import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { PageBanner } from "@/components/admin/PageBanner";
import { SectionPanel, type PanelSection } from "@/components/admin/SectionPanel";
import { PAGE_ICONS } from "@/components/admin/pageIcons";
import { isContentKey, mergeContent } from "@/lib/content/defaults";
import { getPage } from "@/lib/content/schema";
import { sectionsOfPage } from "@/lib/content/sections";

const BANNER_BTN =
  "inline-flex items-center gap-2 rounded-xl border border-[#ffb27a] bg-[#0b2036]/60 px-5 py-3 text-base font-semibold text-white transition hover:bg-[#ffb27a]/15";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: getPage(slug)?.label ?? "Website pages" };
}

export default async function PageSectionsScreen({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { supabase } = await requireAdmin();
  const { slug } = await params;
  const page = getPage(slug);
  const defs = sectionsOfPage(slug).filter((s) => isContentKey(s.key));
  if (!page || defs.length === 0) notFound();

  const open = (await searchParams).open;
  const wanted = typeof open === "string" && defs.some((s) => s.key === open) ? open : undefined;

  const { data } = await supabase
    .from("site_content")
    .select("key,data")
    .in("key", defs.map((s) => s.key));
  const savedByKey = new Map((data ?? []).map((r) => [r.key as string, r.data]));

  const sections: PanelSection[] = defs.map((s) => ({
    key: s.key,
    title: s.label,
    help: s.help,
    fields: s.fields,
    initial: mergeContent(s.key as never, savedByKey.get(s.key)) as unknown as Record<string, unknown>,
    edited: savedByKey.has(s.key),
  }));

  const isSite = page.slug === "site";

  return (
    <>
      <PageBanner
        icon={PAGE_ICONS[page.slug]}
        title={isSite ? "Site" : page.label}
        gold={isSite ? "Settings" : "Page"}
        text={page.text}
      >
        <Link href="/admin/pages" className={BANNER_BTN}>
          All pages
        </Link>
        <Link href={page.view} target="_blank" className={BANNER_BTN}>
          View on website
        </Link>
      </PageBanner>
      <SectionPanel sections={sections} defaultOpen={wanted} />
    </>
  );
}
