"use client";

import React, { useActionState, useMemo, useState } from "react";
import Link from "next/link";
import { createOrder } from "@/app/admin/(panel)/orders/actions";
import { PAYMENT_METHODS, PAYMENT_STATUSES } from "@/lib/admin/constants";
import { formatINR } from "@/lib/admin/format";
import { AdminIcon } from "./AdminIcons";
import { AdminSelect } from "./AdminSelect";
import { SubmitButton } from "./forms";
import { BTN_SOFT, CARD, FieldError, INPUT, LABEL, Notice } from "./ui";

export interface SellableProduct {
  id: string;
  code: string;
  name: string;
  price: number | null;
  stock: number;
}

interface Line {
  key: number;
  productId: string;
  quantity: number;
}

export function OrderForm({ products }: { products: SellableProduct[] }) {
  const [state, action] = useActionState(createOrder, {});
  const err = state.fieldErrors ?? {};
  const v = (key: string, fallback = "") => state.values?.[key] ?? fallback;

  const [lines, setLines] = useState<Line[]>([{ key: 1, productId: "", quantity: 1 }]);
  const [discount, setDiscount] = useState(v("discount", "0"));
  const [tax, setTax] = useState(v("tax_percent", "12"));

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const subtotal = lines.reduce((sum, l) => {
    const p = byId.get(l.productId);
    return sum + (p?.price ?? 0) * (l.quantity || 0);
  }, 0);
  const disc = Math.min(Math.max(Number(discount) || 0, 0), subtotal);
  const taxAmount = Math.round(((subtotal - disc) * (Number(tax) || 0))) / 100;
  const total = subtotal - disc + taxAmount;

  const update = (key: number, patch: Partial<Line>) =>
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const add = () =>
    setLines((prev) => [...prev, { key: Math.max(0, ...prev.map((l) => l.key)) + 1, productId: "", quantity: 1 }]);
  const remove = (key: number) =>
    setLines((prev) => (prev.length > 1 ? prev.filter((l) => l.key !== key) : prev));

  const items = JSON.stringify(
    lines.filter((l) => l.productId).map((l) => ({ product_id: l.productId, quantity: Number(l.quantity) || 0 }))
  );

  return (
    <form action={action} className="grid grid-cols-1 gap-6 xl:grid-cols-3" noValidate>
      <input type="hidden" name="items" value={items} />

      <div className="space-y-6 xl:col-span-2">
        {state.error && <Notice tone="error">{state.error}</Notice>}

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Customer</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="customer_name" className={LABEL}>Name / company *</label>
              <input id="customer_name" name="customer_name" required maxLength={120} defaultValue={v("customer_name")} className={INPUT} />
              <FieldError message={err.customer_name} />
            </div>
            <div>
              <label htmlFor="customer_phone" className={LABEL}>Phone</label>
              <input id="customer_phone" name="customer_phone" type="tel" maxLength={30} defaultValue={v("customer_phone")} className={INPUT} />
              <FieldError message={err.customer_phone} />
            </div>
            <div>
              <label htmlFor="customer_email" className={LABEL}>Email</label>
              <input id="customer_email" name="customer_email" type="email" maxLength={160} defaultValue={v("customer_email")} className={INPUT} />
              <FieldError message={err.customer_email} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="shipping_address" className={LABEL}>Delivery address</label>
              <textarea id="shipping_address" name="shipping_address" rows={3} maxLength={500} defaultValue={v("shipping_address")} className={INPUT} />
              <FieldError message={err.shipping_address} />
            </div>
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#0f2942]">Products</h2>
            <button type="button" onClick={add} className={`${BTN_SOFT} px-3 py-2`}>
              <AdminIcon name="plus" className="h-4 w-4" /> Add line
            </button>
          </div>
          <FieldError message={err.items} />

          <ul className="mt-4 space-y-3">
            {lines.map((line) => {
              const p = byId.get(line.productId);
              return (
                <li key={line.key} className="grid grid-cols-[1fr_auto] gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:grid-cols-[1fr_110px_120px_auto] sm:items-center">
                  <label className="col-span-2 sm:col-span-1">
                    <span className="sr-only">Product</span>
                    <AdminSelect
                      value={line.productId}
                      onChange={(id) => update(line.key, { productId: id })}
                      className={`${INPUT} mt-0`}
                    >
                      <option value="">Choose a product</option>
                      {products.map((pr) => {
                        const blocked = pr.price == null || pr.stock <= 0;
                        return (
                          <option key={pr.id} value={pr.id} disabled={blocked}>
                            {pr.name} ({pr.code.toUpperCase()})
                            {pr.price == null ? " — no price" : pr.stock <= 0 ? " — out of stock" : ` — ${pr.stock} left`}
                          </option>
                        );
                      })}
                    </AdminSelect>
                  </label>
                  <label>
                    <span className="sr-only">Quantity</span>
                    <input
                      type="number"
                      min={1}
                      max={p?.stock ?? 100000}
                      step={1}
                      value={line.quantity}
                      onChange={(e) => update(line.key, { quantity: Number(e.target.value) })}
                      className={`${INPUT} mt-0`}
                      aria-label="Quantity"
                    />
                  </label>
                  <p className="text-right text-sm font-semibold text-[#0f2942]">
                    {p?.price != null ? formatINR(p.price * (line.quantity || 0)) : "—"}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(line.key)}
                    disabled={lines.length === 1}
                    aria-label="Remove line"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                  >
                    <AdminIcon name="trash" className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <label htmlFor="notes" className={LABEL}>Notes (only your team sees this)</label>
          <textarea id="notes" name="notes" rows={3} maxLength={1000} defaultValue={v("notes")} className={INPUT} />
          <FieldError message={err.notes} />
        </section>
      </div>

      <div className="space-y-6">
        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd className="font-medium">{formatINR(subtotal)}</dd></div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-500"><label htmlFor="discount">Discount (₹)</label></dt>
              <dd><input id="discount" name="discount" type="number" min={0} step="0.01" value={discount} onChange={(e) => setDiscount(e.target.value)} className={`${INPUT} mt-0 w-28 text-right`} /></dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-500"><label htmlFor="tax_percent">GST (%)</label></dt>
              <dd><input id="tax_percent" name="tax_percent" type="number" min={0} max={100} step="0.01" value={tax} onChange={(e) => setTax(e.target.value)} className={`${INPUT} mt-0 w-28 text-right`} /></dd>
            </div>
            <div className="flex justify-between"><dt className="text-slate-500">GST amount</dt><dd className="font-medium">{formatINR(taxAmount)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
              <dt className="font-semibold text-[#0f2942]">Total</dt>
              <dd className="font-bold text-[#c9510c]">{formatINR(total)}</dd>
            </div>
          </dl>
          <FieldError message={err.discount} />
          <FieldError message={err.tax_percent} />
          <p className="mt-3 text-xs text-slate-500">The final amount is worked out again on the server from the saved prices.</p>
        </section>

        <section className={`${CARD} space-y-5 p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Payment</h2>
          <div>
            <label htmlFor="payment_status" className={LABEL}>Status</label>
            <AdminSelect id="payment_status" name="payment_status" defaultValue={v("payment_status", "unpaid")} className={INPUT}>
              {PAYMENT_STATUSES.filter((s) => s !== "refunded").map((s) => (
                <option key={s} value={s} className="capitalize">{s}</option>
              ))}
            </AdminSelect>
            <FieldError message={err.payment_status} />
          </div>
          <div>
            <label htmlFor="payment_method" className={LABEL}>Method</label>
            <AdminSelect id="payment_method" name="payment_method" defaultValue={v("payment_method")} className={INPUT}>
              <option value="">Not set</option>
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </AdminSelect>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
          <SubmitButton
            pendingText="Creating…"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#d9610f] to-[#c9510c] px-4 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(201,81,12,0.7)] transition hover:from-[#e06a17] hover:to-[#b94a0a] disabled:opacity-60"
          >
            Create order
          </SubmitButton>
          <Link href="/admin/orders" className={`${BTN_SOFT} flex-1 py-3`}>Cancel</Link>
        </div>
      </div>
    </form>
  );
}
