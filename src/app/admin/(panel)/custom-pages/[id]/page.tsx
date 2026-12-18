import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { isUuid } from "@/lib/admin/validate";
import { formatDateTime } from "@/lib/admin/format";
import type { CustomPage } from "@/lib/custom-pages-shared";
import { BTN_SOFT, PageHeader } from "@/components/admin/ui";
import { CustomPageForm } from "@/components/admin/CustomPageForm";

export default async function EditCustomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("custom_pages").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const page = data as CustomPage;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={`/${page.slug} · last updated ${formatDateTime(page.updated_at)}`}
        actions={
          page.status === "published" ? (
            <Link href={`/${page.slug}`} target="_blank" className={BTN_SOFT}>
              View on website
            </Link>
          ) : undefined
        }
      />
      <CustomPageForm page={page} />
    </>
  );
}
