import React from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { isUuid } from "@/lib/admin/validate";
import type { Category } from "@/lib/admin/types";
import { PageHeader } from "@/components/admin/ui";
import { CategoryForm } from "@/components/admin/CategoryForm";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("categories").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const category = data as Category;

  return (
    <>
      <PageHeader title={category.name} subtitle="Change the name, photo, description or order." />
      <div className="max-w-2xl">
        <CategoryForm category={category} />
      </div>
    </>
  );
}
