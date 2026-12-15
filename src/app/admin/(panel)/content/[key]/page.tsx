import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { BTN_SOFT, PageHeader } from "@/components/admin/ui";
import { isContentKey, mergeContent } from "@/lib/content/defaults";
import { getSection } from "@/lib/content/sections";

// A fixed title: a title built from the address would block prerendering and break the build.
export const metadata = { title: "Website content" };

export default async function ContentEditPage({ params }: { params: Promise<{ key: string }> }) {
  const { supabase } = await requireAdmin();
  const { key } = await params;
  const section = isContentKey(key) ? getSection(key) : undefined;
  if (!section || !isContentKey(key)) notFound();

  const { data } = await supabase.from("site_content").select("data").eq("key", key).maybeSingle();
  const initial = mergeContent(key, data?.data) as unknown as Record<string, unknown>;

  return (
    <>
      <PageHeader
        title={section.label}
        subtitle={section.help}
        actions={
          <>
            <Link href="/admin/pages" className={BTN_SOFT}>
              All pages
            </Link>
            <Link href={section.view} target="_blank" className={BTN_SOFT}>
              View on website
            </Link>
          </>
        }
      />
      <ContentEditor
        key={key}
        sectionKey={key}
        fields={section.fields}
        initial={initial}
        isCustomised={Boolean(data)}
      />
    </>
  );
}
