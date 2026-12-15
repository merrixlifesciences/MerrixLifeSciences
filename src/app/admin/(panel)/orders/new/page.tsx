import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { BTN_PRIMARY, Notice, PageHeader } from "@/components/admin/ui";
import { OrderForm, type SellableProduct } from "@/components/admin/OrderForm";

export default async function NewOrderPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("products")
    .select("id,code,name,price,stock")
    .neq("status", "archived")
    .order("name")
    .limit(1000);
  const products = (data ?? []) as SellableProduct[];

  return (
    <>
      <PageHeader title="New order" subtitle="Record a sale. Stock goes down as soon as you create it." />
      {products.length === 0 ? (
        <Notice tone="warn">
          There are no products to sell yet.{" "}
          <Link href="/admin/products/new" className={`${BTN_PRIMARY} ml-2 px-3 py-1.5`}>Add a product</Link>
        </Notice>
      ) : (
        <OrderForm products={products} />
      )}
    </>
  );
}
