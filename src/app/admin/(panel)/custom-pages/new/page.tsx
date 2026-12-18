import React from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/ui";
import { CustomPageForm } from "@/components/admin/CustomPageForm";

export default async function NewCustomPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add page" subtitle="A new page for the website. Add it to the menu if you like." />
      <CustomPageForm />
    </>
  );
}
