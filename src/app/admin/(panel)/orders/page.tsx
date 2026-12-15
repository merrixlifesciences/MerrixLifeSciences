import { ListViews } from "@/components/admin/ListViews";
import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { ORDER_STATUSES } from "@/lib/admin/constants";
import { formatCompactINR, formatDateTime, formatINR } from "@/lib/admin/format";
import { orderLabel } from "@/lib/admin/types";
import { AdminIcon } from "@/components/admin/AdminIcons";
import {
  BTN_PRIMARY,
  BTN_SOFT,
  Badge,
  CARD,
  EmptyState,
  INPUT,
  Notice,
  ORDER_TONE,
  PageHeader,
  PAYMENT_TONE,
  StatCard,
  TD,
  TH,
} from "@/components/admin/ui";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const NOTICES: Record<string, { tone: "success" | "error"; text: string }> = {
  deleted: { tone: "success", text: "Order deleted." },
  error: { tone: "error", text: "That did not work. Try again." },
};

export default async function OrdersPage({ searchParams }: { searchParams: Search }) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;

  const status = one(sp.status);
  const q = one(sp.q).replace(/[^a-zA-Z0-9 _.-]/g, "").trim().slice(0, 60);
  const notice = NOTICES[one(sp.notice)];

  let query = supabase
    .from("orders")
    .select("id,order_no,customer_name,customer_phone,status,payment_status,total,created_at,items:order_items(quantity)")
    .order("created_at", { ascending: false })
    .limit(200);
  if ((ORDER_STATUSES as readonly string[]).includes(status)) query = query.eq("status", status);
  if (q) {
    const number = q.replace(/^mrx-?/i, "");
    query = /^\d{1,12}$/.test(number)
      ? query.or(`customer_name.ilike.%${q}%,order_no.eq.${number}`)
      : query.ilike("customer_name", `%${q}%`);
  }

  const [ordersRes, countsRes] = await Promise.all([
    query,
    supabase.from("orders").select("status,total,created_at").limit(5000),
  ]);
  const orders = ordersRes.data ?? [];
  const counts = new Map<string, number>();
  for (const o of countsRes.data ?? []) counts.set(o.status, (counts.get(o.status) ?? 0) + 1);
  const total = countsRes.data?.length ?? 0;
  const sold = (countsRes.data ?? []).filter((o) => o.status !== "cancelled");
  const revenueAll = sold.reduce((s, o) => s + Number(o.total), 0);
  const since30 = new Date().getTime() - 30 * 86400000;
  const revenue30 = sold
    .filter((o) => new Date(o.created_at).getTime() >= since30)
    .reduce((s, o) => s + Number(o.total), 0);

  const tab = (value: string, label: string, n: number) => {
    const active = status === value;
    const href = value ? `/admin/orders?status=${value}${q ? `&q=${q}` : ""}` : `/admin/orders${q ? `?q=${q}` : ""}`;
    return (
      <Link
        key={label}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
          active ? "bg-[#0f2942] text-white shadow" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
        }`}
      >
        {label}
        <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-slate-100 text-slate-500"}`}>{n}</span>
      </Link>
    );
  };

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Track every sale from first call to delivery."
        actions={
          <Link href="/admin/orders/new" className={BTN_PRIMARY}>
            <AdminIcon name="plus" className="h-4 w-4" /> New order
          </Link>
        }
      />
      {notice && (
        <div className="mb-5">
          <Notice tone={notice.tone}>{notice.text}</Notice>
        </div>
      )}

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="All orders" value={String(total)} icon="cart" tone="navy" href="/admin/orders" />
        <StatCard label="Pending" value={String(counts.get("pending") ?? 0)} hint="Need your attention" icon="alert" tone="orange" href="/admin/orders?status=pending" />
        <StatCard label="Delivered" value={String(counts.get("delivered") ?? 0)} icon="check" tone="green" href="/admin/orders?status=delivered" />
        <StatCard label="Revenue, 30 days" value={formatCompactINR(revenue30)} hint={`${formatINR(revenueAll)} all time`} icon="rupee" tone="violet" />
      </div>

      <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">
        {tab("", "all", total)}
        {ORDER_STATUSES.map((s) => tab(s, s, counts.get(s) ?? 0))}
      </div>

      <form method="get" className={`${CARD} mb-5 flex flex-col gap-3 p-4 sm:flex-row`}>
        {status && <input type="hidden" name="status" value={status} />}
        <input name="q" defaultValue={q} placeholder="Search customer or order number (e.g. 1005)" aria-label="Search orders" className={`${INPUT} mt-0 flex-1`} />
        <button type="submit" className={BTN_PRIMARY}>
          <AdminIcon name="search" className="h-4 w-4" /> Search
        </button>
        {(q || status) && <Link href="/admin/orders" className={BTN_SOFT}>Clear</Link>}
      </form>

      <section className={`${CARD} overflow-hidden`}>
        {ordersRes.error ? (
          <div className="p-5"><Notice tone="error">Could not load orders. Check that you ran supabase/schema.sql.</Notice></div>
        ) : orders.length === 0 ? (
          <EmptyState
            icon="cart"
            title={q || status ? "No orders match" : "No orders yet"}
            text={q || status ? "Try a different search or tab." : "Create an order when you make a sale."}
            action={!q && !status && <Link href="/admin/orders/new" className={BTN_PRIMARY}>Create the first order</Link>}
          />
        ) : (
          <ListViews
            grid={
          <ul className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 lg:grid-cols-3">
            {orders.map((o) => {
              const units = (o.items as { quantity: number }[]).reduce((s, i) => s + i.quantity, 0);
              return (
                <li key={o.id}>
                  <Link
                    href={`/admin/orders/${o.id}`}
                    className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#c9510c]/40"
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#0f2942]">{orderLabel(o.order_no)}</span>
                      <span className="font-semibold text-[#0f2942]">{formatINR(Number(o.total))}</span>
                    </span>
                    <span className="mt-1 block text-sm font-medium text-slate-800">{o.customer_name}</span>
                    <span className="block text-xs text-slate-500">
                      {formatDateTime(o.created_at)} · {units} {units === 1 ? "item" : "items"}
                    </span>
                    <span className="mt-3 flex flex-wrap gap-2">
                      <Badge tone={ORDER_TONE[o.status]}>{o.status}</Badge>
                      <Badge tone={PAYMENT_TONE[o.payment_status]}>{o.payment_status}</Badge>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
            }
            table={
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px]">
              <thead className="border-b border-slate-100 bg-slate-50/70">
                <tr>
                  <th className={TH}>Order</th>
                  <th className={TH}>Customer</th>
                  <th className={TH}>Date</th>
                  <th className={TH}>Items</th>
                  <th className={TH}>Status</th>
                  <th className={TH}>Payment</th>
                  <th className={`${TH} text-right`}>Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => {
                  const units = (o.items as { quantity: number }[]).reduce((s, i) => s + i.quantity, 0);
                  return (
                    <tr key={o.id} className="transition hover:bg-slate-50/70">
                      <td className={TD}>
                        <Link href={`/admin/orders/${o.id}`} className="font-semibold text-[#0f2942] hover:text-[#c9510c]">
                          {orderLabel(o.order_no)}
                        </Link>
                      </td>
                      <td className={TD}>
                        <p className="font-medium text-slate-800">{o.customer_name}</p>
                        {o.customer_phone && <p className="text-xs text-slate-500">{o.customer_phone}</p>}
                      </td>
                      <td className={`${TD} text-xs text-slate-500`}>{formatDateTime(o.created_at)}</td>
                      <td className={TD}>{units}</td>
                      <td className={TD}><Badge tone={ORDER_TONE[o.status]}>{o.status}</Badge></td>
                      <td className={TD}><Badge tone={PAYMENT_TONE[o.payment_status]}>{o.payment_status}</Badge></td>
                      <td className={`${TD} text-right font-semibold text-[#0f2942]`}>{formatINR(Number(o.total))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
            }
          />
        )}
      </section>
    </>
  );
}
