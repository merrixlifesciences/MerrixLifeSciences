"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/admin/constants";
import {
  Fields,
  dbMessage,
  formValues,
  isUuid,
  type FormState,
} from "@/lib/admin/validate";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createOrder(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const f = new Fields(formData);

  const name = f.text("customer_name", "Customer name", { required: true, max: 120 });
  const phone = f.text("customer_phone", "Phone", { max: 30 });
  const email = f.text("customer_email", "Email", { max: 160 });
  if (email && !EMAIL.test(email)) f.errors.customer_email = "Enter a valid email address";
  const address = f.text("shipping_address", "Address", { max: 500 });
  const method = f.text("payment_method", "Payment method", { max: 40 });
  const paymentStatus = f.oneOf("payment_status", "Payment status", PAYMENT_STATUSES);
  const notes = f.text("notes", "Notes", { max: 1000 });
  const discount = f.number("discount", "Discount", { min: 0, max: 100000000 }) ?? 0;
  const taxPercent = f.number("tax_percent", "GST", { min: 0, max: 100 }) ?? 0;

  // Product lines come as JSON from the form. Only ids and quantities are used:
  // prices are always read from the database by the order function.
  const merged = new Map<string, number>();
  try {
    const raw = JSON.parse(String(formData.get("items") ?? "[]"));
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) throw new Error();
    for (const line of raw) {
      const id = String(line?.product_id ?? "");
      const qty = Number(line?.quantity);
      if (!isUuid(id) || !Number.isInteger(qty) || qty < 1 || qty > 100000) throw new Error();
      merged.set(id, (merged.get(id) ?? 0) + qty);
    }
  } catch {
    f.errors.items = "Add at least one product with a quantity.";
  }

  if (!f.ok) {
    return { error: "Please fix the highlighted fields.", fieldErrors: f.errors, values: formValues(formData) };
  }

  const { data, error } = await supabase.rpc("create_order", {
    p_customer_name: name,
    p_customer_phone: phone,
    p_customer_email: email,
    p_shipping_address: address,
    p_items: Array.from(merged, ([product_id, quantity]) => ({ product_id, quantity })),
    p_discount: discount,
    p_tax_percent: taxPercent,
    p_payment_method: method,
    p_payment_status: paymentStatus,
    p_notes: notes,
  });

  if (error || !data) {
    return {
      error: dbMessage(error ?? {}, "Could not create the order. Try again."),
      values: formValues(formData),
    };
  }

  updateTag("catalog");
  redirect(`/admin/orders/${data}?notice=created`);
}

export async function updateOrderStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!isUuid(id) || !(ORDER_STATUSES as readonly string[]).includes(status)) {
    redirect("/admin/orders?notice=error");
  }

  const { error } = await supabase.rpc("set_order_status", { p_order_id: id, p_status: status });
  if (error) {
    redirect(`/admin/orders/${id}?error=${encodeURIComponent(dbMessage(error, "Could not change the status."))}`);
  }
  updateTag("catalog");
  redirect(`/admin/orders/${id}?notice=status`);
}

export async function updateOrderDetails(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/orders?notice=error");

  const f = new Fields(formData);
  const paymentStatus = f.oneOf("payment_status", "Payment status", PAYMENT_STATUSES);
  const method = f.text("payment_method", "Payment method", { max: 40 });
  const notes = f.text("notes", "Notes", { max: 1000 });
  if (!f.ok) redirect(`/admin/orders/${id}?error=${encodeURIComponent("Those details are not valid.")}`);

  const { error } = await supabase
    .from("orders")
    .update({ payment_status: paymentStatus, payment_method: method || null, notes: notes || null })
    .eq("id", id);
  if (error) redirect(`/admin/orders/${id}?error=${encodeURIComponent("Could not save. Try again.")}`);
  redirect(`/admin/orders/${id}?notice=saved`);
}

export async function deleteOrder(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/orders?notice=error");

  // Only cancelled orders can be deleted: their stock has already been put back.
  const { data } = await supabase.from("orders").select("status").eq("id", id).maybeSingle();
  if (data?.status !== "cancelled") {
    redirect(`/admin/orders/${id}?error=${encodeURIComponent("Cancel the order first, then delete it.")}`);
  }
  const { error } = await supabase.from("orders").delete().eq("id", id);
  if (error) redirect(`/admin/orders/${id}?error=${encodeURIComponent("Could not delete the order.")}`);
  redirect("/admin/orders?notice=deleted");
}
