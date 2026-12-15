import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { isUuid } from "@/lib/admin/validate";
import { formatDateTime } from "@/lib/admin/format";
import type { Category, Product } from "@/lib/admin/types";
import { BTN_SOFT, PageHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { supabase } = await requireAdmin();
  const [productRes, categoriesRes] = await Promise.all([
    supabase.from("products").select("*").eq("id", id).maybeSingle(),
    supabase.from("categories").select("*").order("sort_order").order("name"),
  ]);
  if (!productRes.data) notFound();
  const product = productRes.data as Product;

  return (
    <>
      <PageHeader
        title={product.name}
        subtitle={`Code ${product.code.toUpperCase()} · last updated ${formatDateTime(product.updated_at)}`}
        actions={
          product.status === "published" ? (
            <Link href={`/products/${product.code}`} target="_blank" className={BTN_SOFT}>
              View on website
            </Link>
          ) : undefined
        }
      />
      <ProductForm product={product} categories={(categoriesRes.data ?? []) as Category[]} />
    </>
  );
}
