import React from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/ui";
import { CategoryForm } from "@/components/admin/CategoryForm";

export default async function NewCategoryPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add category" subtitle="A group that products belong to, shown on the Products page." />
      <div className="max-w-2xl">
        <CategoryForm />
      </div>
    </>
  );
}
