import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { ORDER_STATUSES, PAYMENT_METHODS, PAYMENT_STATUSES } from "@/lib/admin/constants";
import { formatDateTime, formatINR } from "@/lib/admin/format";
import { orderLabel, type Order, type OrderItem } from "@/lib/admin/types";
import { isUuid } from "@/lib/admin/validate";
import { AdminIcon } from "@/components/admin/AdminIcons";
import { ConfirmButton, SubmitButton } from "@/components/admin/forms";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { PrintButton } from "@/components/admin/PrintButton";
import {
  BTN_SOFT,
  Badge,
  CARD,
  INPUT,
  LABEL,
  Notice,
  ORDER_TONE,
  PageHeader,
  PAYMENT_TONE,
  TD,
  TH,
} from "@/components/admin/ui";
import { deleteOrder, updateOrderDetails, updateOrderStatus } from "../actions";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const NOTICES: Record<string, string> = {
  created: "Order created and stock updated.",
  status: "Order status changed.",
  saved: "Details saved.",
};

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Search;
}) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const [orderRes, itemsRes] = await Promise.all([
    supabase.from("orders").select("*").eq("id", id).maybeSingle(),
    supabase.from("order_items").select("*").eq("order_id", id).order("product_name"),
  ]);
  if (!orderRes.data) notFound();
  const order = orderRes.data as Order;
  const items = (itemsRes.data ?? []) as OrderItem[];

  const notice = NOTICES[one(sp.notice)];
  const error = one(sp.error).slice(0, 200);
  const nextStatus = ORDER_STATUSES[ORDER_STATUSES.indexOf(order.status) + 1];

  return (
    <>
      <PageHeader
        title={`Order ${orderLabel(order.order_no)}`}
        subtitle={`Placed ${formatDateTime(order.created_at)}`}
        actions={
          <>
            <Link href="/admin/orders" className={BTN_SOFT}>All orders</Link>
            <PrintButton />
          </>
        }
      />

      <div className="mb-5 space-y-3">
        {notice && <Notice tone="success">{notice}</Notice>}
        {error && <Notice tone="error">{error}</Notice>}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section className={`${CARD} p-5 sm:p-6`}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={ORDER_TONE[order.status]}>{order.status}</Badge>
              <Badge tone={PAYMENT_TONE[order.payment_status]}>{order.payment_status}</Badge>
            </div>
            <dl className="mt-5 grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Customer</dt>
                <dd className="mt-1 font-semibold text-[#0f2942]">{order.customer_name}</dd>
                {order.customer_phone && <dd className="text-slate-600">{order.customer_phone}</dd>}
                {order.customer_email && <dd className="break-all text-slate-600">{order.customer_email}</dd>}
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Delivery address</dt>
                <dd className="mt-1 whitespace-pre-line text-slate-700">{order.shipping_address || "—"}</dd>
              </div>
            </dl>
          </section>

          <section className={`${CARD} overflow-hidden`}>
            <h2 className="px-5 py-4 text-base font-semibold text-[#0f2942] sm:px-6">Items</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px]">
                <thead className="border-y border-slate-100 bg-slate-50/70">
                  <tr>
                    <th className={TH}>Product</th>
                    <th className={`${TH} text-right`}>Price</th>
                    <th className={`${TH} text-right`}>Qty</th>
                    <th className={`${TH} text-right`}>Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((i) => (
                    <tr key={i.id}>
                      <td className={TD}>
                        <p className="font-medium text-[#0f2942]">{i.product_name}</p>
                        <p className="font-mono text-xs text-slate-500">{i.product_code.toUpperCase()}</p>
                      </td>
                      <td className={`${TD} text-right`}>{formatINR(Number(i.unit_price))}</td>
                      <td className={`${TD} text-right`}>{i.quantity}</td>
                      <td className={`${TD} text-right font-semibold`}>{formatINR(Number(i.line_total))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <dl className="ml-auto w-full max-w-xs space-y-2 p-5 text-sm sm:p-6">
              <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>{formatINR(Number(order.subtotal))}</dd></div>
              {Number(order.discount) > 0 && (
                <div className="flex justify-between"><dt className="text-slate-500">Discount</dt><dd>− {formatINR(Number(order.discount))}</dd></div>
              )}
              <div className="flex justify-between"><dt className="text-slate-500">GST</dt><dd>{formatINR(Number(order.tax))}</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
                <dt className="font-semibold text-[#0f2942]">Total</dt>
                <dd className="font-bold text-[#c9510c]">{formatINR(Number(order.total))}</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="space-y-6 print:hidden">
          <section className={`${CARD} p-5 sm:p-6`}>
            <h2 className="text-base font-semibold text-[#0f2942]">Order status</h2>
            <div className="mt-4 space-y-3">
              {nextStatus && order.status !== "cancelled" && (
                <form action={updateOrderStatus}>
                  <input type="hidden" name="id" value={order.id} />
                  <input type="hidden" name="status" value={nextStatus} />
                  <SubmitButton
                    pendingText="Updating…"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#d9610f] to-[#c9510c] px-4 py-3 text-sm font-semibold capitalize text-white shadow-[0_6px_16px_-6px_rgba(201,81,12,0.7)] transition hover:from-[#e06a17] hover:to-[#b94a0a] disabled:opacity-60"
                  >
                    Mark as {nextStatus}
                  </SubmitButton>
                </form>
              )}
              <form action={updateOrderStatus} className="flex items-start gap-2 [&>div:first-of-type]:min-w-0 [&>div:first-of-type]:flex-1">
                <input type="hidden" name="id" value={order.id} />
                <AdminSelect name="status" defaultValue={order.status} aria-label="Order status" className={`${INPUT} mt-0 capitalize`}>
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s} className="capitalize">{s}</option>
                  ))}
                </AdminSelect>
                <SubmitButton pendingText="…" className={`${BTN_SOFT} shrink-0`}>Set</SubmitButton>
              </form>
              <p className="text-xs text-slate-500">Cancelling puts the stock back. Re-opening takes it again.</p>
            </div>
          </section>

          <section className={`${CARD} p-5 sm:p-6`}>
            <h2 className="text-base font-semibold text-[#0f2942]">Payment & notes</h2>
            <form action={updateOrderDetails} className="mt-4 space-y-4">
              <input type="hidden" name="id" value={order.id} />
              <div>
                <label htmlFor="payment_status" className={LABEL}>Payment status</label>
                <AdminSelect id="payment_status" name="payment_status" defaultValue={order.payment_status} className={INPUT}>
                  {PAYMENT_STATUSES.map((s) => (
                    <option key={s} value={s} className="capitalize">{s}</option>
                  ))}
                </AdminSelect>
              </div>
              <div>
                <label htmlFor="payment_method" className={LABEL}>Method</label>
                <AdminSelect id="payment_method" name="payment_method" defaultValue={order.payment_method ?? ""} className={INPUT}>
                  <option value="">Not set</option>
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </AdminSelect>
              </div>
              <div>
                <label htmlFor="notes" className={LABEL}>Notes</label>
                <textarea id="notes" name="notes" rows={3} maxLength={1000} defaultValue={order.notes ?? ""} className={INPUT} />
              </div>
              <SubmitButton className={`${BTN_SOFT} w-full`}>Save details</SubmitButton>
            </form>
          </section>

          {order.status === "cancelled" && (
            <section className={`${CARD} p-5 sm:p-6`}>
              <h2 className="text-base font-semibold text-[#0f2942]">Delete order</h2>
              <p className="mt-1 text-sm text-slate-500">Only cancelled orders can be deleted.</p>
              <form action={deleteOrder} className="mt-4">
                <input type="hidden" name="id" value={order.id} />
                <ConfirmButton message={`Delete order ${orderLabel(order.order_no)} for good? This cannot be undone.`} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60">
                  <AdminIcon name="trash" className="h-4 w-4" /> Delete order
                </ConfirmButton>
              </form>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
