"use client";

import React, { useActionState } from "react";
import Link from "next/link";
import { saveProduct } from "@/app/admin/(panel)/products/actions";
import { PRODUCT_STATUSES } from "@/lib/admin/constants";
import type { Category, Product } from "@/lib/admin/types";
import { AdminSelect } from "./AdminSelect";
import { CategoryPicker } from "./CategoryPicker";
import { ImageUploader } from "./ImageUploader";
import { SubmitButton } from "./forms";
import { DetailRows, TextRows, readList, type DetailRow } from "./RepeatRows";
import { BTN_SOFT, CARD, FieldError, INPUT, LABEL, Notice } from "./ui";

export function ProductForm({
  product,
  categories,
}: {
  product?: Product;
  categories: Category[];
}) {
  const [state, action] = useActionState(saveProduct, {});
  const err = state.fieldErrors ?? {};
  const v = (key: string, fallback: string | number | null | undefined) =>
    state.values?.[key] ?? (fallback == null ? "" : String(fallback));

  return (
    <form action={action} className="grid grid-cols-1 gap-6 xl:grid-cols-3" noValidate>
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="space-y-6 xl:col-span-2">
        {state.error && <Notice tone="error">{state.error}</Notice>}

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Basic details</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className={LABEL}>Product name *</label>
              <input id="name" name="name" required maxLength={120} defaultValue={v("name", product?.name)} className={INPUT} placeholder="e.g. MerriCef-500 Tablets" />
              <FieldError message={err.name} />
            </div>

            <div>
              <label htmlFor="code" className={LABEL}>Product code</label>
              <input id="code" name="code" maxLength={41} defaultValue={v("code", product?.code)} className={`${INPUT} font-mono`} placeholder="mrx-ph-03 (blank = from name)" />
              <p className="mt-1 text-xs text-slate-500">Used in the website address. Small letters, numbers and dashes.</p>
              <FieldError message={err.code} />
            </div>

            <div>
              <label htmlFor="category_id" className={LABEL}>Category *</label>
              <AdminSelect id="category_id" name="category_id" defaultValue={v("category_id", product?.category_id)} className={INPUT}>
                <option value="">Choose a category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </AdminSelect>
              <FieldError message={err.category_id} />
              {categories.length === 0 && (
                <p className="mt-1 text-xs text-amber-700">
                  No categories yet. <Link href="/admin/categories" className="font-semibold underline">Add one first</Link>.
                </p>
              )}
            </div>

            <fieldset className="sm:col-span-2">
              <legend className={LABEL}>Also show in these categories</legend>
              <p className="mb-2 text-xs text-slate-500">
                The product is listed under its main category above and under every category chosen here.
              </p>
              <CategoryPicker
                // A new key rebuilds the picker when the form hands back what was typed after a failed save.
                key={state.values?.extra_category_ids ?? "saved"}
                name="extra_category_ids"
                options={categories.map((c) => ({ id: c.id, name: c.name }))}
                initial={
                  state.values
                    ? (state.values.extra_category_ids ?? "").split(",").filter(Boolean)
                    : (product?.extra_category_ids ?? [])
                }
              />
              <FieldError message={err.extra_category_ids} />
            </fieldset>

            <div>
              <label htmlFor="dosage_form" className={LABEL}>Dosage form</label>
              <input id="dosage_form" name="dosage_form" maxLength={120} defaultValue={v("dosage_form", product?.dosage_form)} className={INPUT} placeholder="Film-Coated Oral Tablets" />
              <FieldError message={err.dosage_form} />
            </div>

            <div>
              <label htmlFor="pack_size" className={LABEL}>Pack size</label>
              <input id="pack_size" name="pack_size" maxLength={120} defaultValue={v("pack_size", product?.pack_size)} className={INPUT} placeholder="10 x 10 Alu-Alu Blister" />
              <FieldError message={err.pack_size} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="compliance" className={LABEL}>Standards / approvals</label>
              <input id="compliance" name="compliance" maxLength={120} defaultValue={v("compliance", product?.compliance)} className={INPUT} placeholder="IP / BP / WHO-GMP" />
              <FieldError message={err.compliance} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="description" className={LABEL}>Description</label>
              <textarea id="description" name="description" rows={5} maxLength={1500} defaultValue={v("description", product?.description)} className={INPUT} placeholder="What the product is and who it is for." />
              <FieldError message={err.description} />
            </div>
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Sizes and variants</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500">
            Every pack size or variant this product comes in. They show as small tags on the product page.
          </p>
          <TextRows
            name="sizes"
            initial={readList<string>(state.values?.sizes, product?.sizes ?? [])}
            max={12}
            maxLength={60}
            placeholder="e.g. Strip of 10 tablets"
            addLabel="Add size"
            suggestions={["Strip of 10", "Box of 10 strips", "10 ml vial", "100 ml bottle"]}
          />
          <FieldError message={err.sizes} />
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Key points</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500">
            Short lines that sell the product. They show as a tick list next to the photo. Up to 8.
          </p>
          <TextRows
            name="highlights"
            initial={readList<string>(state.values?.highlights, product?.highlights ?? [])}
            max={8}
            maxLength={140}
            placeholder="e.g. Made under WHO-GMP certified process"
            addLabel="Add point"
          />
          <FieldError message={err.highlights} />
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">More details</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500">
            Any extra information, as a name and a value. These rows are added to the Product Details table on the
            product page, under code, category, dosage form, pack size and standard. Use the tags for quick starts.
          </p>
          <DetailRows
            name="extra_details"
            initial={readList<DetailRow>(state.values?.extra_details, product?.extra_details ?? [])}
            max={12}
            suggestions={["Composition", "Strength", "Storage", "Shelf life", "Therapeutic use", "Packing"]}
          />
          <FieldError message={err.extra_details} />
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Photos</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500">The first photo is the main one. Add up to 6.</p>
          <ImageUploader name="images" folder="products" initial={product?.images ?? []} max={6} error={err.images} />
        </section>
      </div>

      <div className="space-y-6">
        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Visibility</h2>
          <div className="mt-4 space-y-5">
            <div>
              <label htmlFor="status" className={LABEL}>Status</label>
              <AdminSelect id="status" name="status" defaultValue={v("status", product?.status ?? "draft")} className={INPUT}>
                {PRODUCT_STATUSES.map((s) => (
                  <option key={s} value={s} className="capitalize">{s}</option>
                ))}
              </AdminSelect>
              <p className="mt-1 text-xs text-slate-500">Only <strong>published</strong> products show on the website.</p>
              <FieldError message={err.status} />
            </div>
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
              <input type="checkbox" name="featured" defaultChecked={state.values ? state.values.featured === "on" : product?.featured} className="h-4 w-4 rounded border-slate-300 accent-[#c9510c]" />
              Featured product
            </label>
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Price & stock</h2>
          <div className="mt-4 space-y-5">
            <div>
              <label htmlFor="price" className={LABEL}>Price per pack (₹)</label>
              <input id="price" name="price" type="number" inputMode="decimal" min={0} step="0.01" defaultValue={v("price", product?.price)} className={INPUT} placeholder="0.00" />
              <p className="mt-1 text-xs text-slate-500">For your records only. It is not shown on the website.</p>
              <FieldError message={err.price} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="stock" className={LABEL}>In stock *</label>
                <input id="stock" name="stock" type="number" inputMode="numeric" min={0} step={1} required defaultValue={v("stock", product?.stock ?? 0)} className={INPUT} />
                <FieldError message={err.stock} />
              </div>
              <div>
                <label htmlFor="low_stock_threshold" className={LABEL}>Alert at *</label>
                <input id="low_stock_threshold" name="low_stock_threshold" type="number" inputMode="numeric" min={0} step={1} required defaultValue={v("low_stock_threshold", product?.low_stock_threshold ?? 10)} className={INPUT} />
                <FieldError message={err.low_stock_threshold} />
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
          <SubmitButton className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#d9610f] to-[#c9510c] px-4 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(201,81,12,0.7)] transition hover:from-[#e06a17] hover:to-[#b94a0a] disabled:opacity-60">
            {product ? "Save changes" : "Create product"}
          </SubmitButton>
          <Link href="/admin/products" className={`${BTN_SOFT} flex-1 py-3`}>Cancel</Link>
        </div>
      </div>
    </form>
  );
}
