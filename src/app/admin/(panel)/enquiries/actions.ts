"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { ENQUIRY_STATUSES } from "@/lib/admin/constants";
import { isUuid } from "@/lib/admin/validate";

export async function setEnquiryStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!isUuid(id) || !(ENQUIRY_STATUSES as readonly string[]).includes(status)) {
    redirect("/admin/enquiries?notice=error");
  }
  const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
  redirect(error ? "/admin/enquiries?notice=error" : `/admin/enquiries?open=${id}&notice=saved`);
}

export async function deleteEnquiry(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/enquiries?notice=error");
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  redirect(error ? "/admin/enquiries?notice=error" : "/admin/enquiries?notice=deleted");
}
