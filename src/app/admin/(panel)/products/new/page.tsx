import React from "react";
import { requireAdmin } from "@/lib/admin/auth";
import type { Category } from "@/lib/admin/types";
import { PageHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProductPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("categories").select("*").order("sort_order").order("name");

  return (
    <>
      <PageHeader title="Add product" subtitle="Fill in the details, add photos and choose when it goes live." />
      <ProductForm categories={(data ?? []) as Category[]} />
    </>
  );
}
