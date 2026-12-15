import React, { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { AdminFrame } from "@/components/admin/AdminFrame";

function PanelFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f3f5f9]">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#c9510c]" />
    </div>
  );
}

async function PanelShell({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const { count } = await admin.supabase
    .from("enquiries")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");
  return (
    <AdminFrame email={admin.email} unread={count ?? 0}>
      {children}
    </AdminFrame>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<PanelFallback />}>
      <PanelShell>{children}</PanelShell>
    </Suspense>
  );
}
