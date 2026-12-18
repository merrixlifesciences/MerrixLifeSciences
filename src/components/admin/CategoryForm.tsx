"use client";

import React, { useActionState } from "react";
import Link from "next/link";
import { saveCategory } from "@/app/admin/(panel)/categories/actions";
import type { Category } from "@/lib/admin/types";
import { ImageUploader } from "./ImageUploader";
import { SubmitButton } from "./forms";
import { BTN_SOFT, CARD, FieldError, INPUT, LABEL, Notice } from "./ui";

export function CategoryForm({ category }: { category?: Category }) {
  const [state, action] = useActionState(saveCategory, {});
  const err = state.fieldErrors ?? {};
  const v = (key: string, fallback: string | number | null | undefined) =>
    state.values?.[key] ?? (fallback == null ? "" : String(fallback));

  return (
    <form action={action} className={`${CARD} space-y-5 p-5 sm:p-6`} noValidate>
      <h2 className="text-base font-semibold text-[#0f2942]">
        {category ? `Edit “${category.name}”` : "Add a category"}
      </h2>
      {category && <input type="hidden" name="id" value={category.id} />}
      {state.error && <Notice tone="error">{state.error}</Notice>}

      <div>
        <label htmlFor="cat-name" className={LABEL}>Name *</label>
        <input id="cat-name" name="name" required maxLength={80} defaultValue={v("name", category?.name)} className={INPUT} placeholder="e.g. Injectables" />
        <FieldError message={err.name} />
      </div>
      <div>
        <label htmlFor="cat-tagline" className={LABEL}>Tagline</label>
        <input id="cat-tagline" name="tagline" maxLength={80} defaultValue={v("tagline", category?.tagline)} className={INPUT} placeholder="e.g. Brain & Nerve Care" />
        <p className="mt-1 text-xs text-slate-500">A short line shown under the name in the product category list.</p>
        <FieldError message={err.tagline} />
      </div>
      <div>
        <label htmlFor="cat-desc" className={LABEL}>Description</label>
        <textarea id="cat-desc" name="description" rows={4} maxLength={600} defaultValue={v("description", category?.description)} className={INPUT} />
        <FieldError message={err.description} />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          name="hide_if_empty"
          defaultChecked={state.values ? state.values.hide_if_empty === "on" : !!category?.hide_if_empty}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#c9510c]"
        />
        <span>
          <span className="font-medium">Hide on the website while it has no products</span>
          <span className="block text-xs text-slate-500">
            It is left out of the product list, menu and search, and shows again by itself once a published product is added.
          </span>
        </span>
      </label>
      <div>
        <label htmlFor="cat-sort" className={LABEL}>Order on the website</label>
        <input id="cat-sort" name="sort_order" type="number" min={0} max={9999} step={1} defaultValue={v("sort_order", category?.sort_order ?? 0)} className={INPUT} />
        <p className="mt-1 text-xs text-slate-500">Smaller numbers come first.</p>
        <FieldError message={err.sort_order} />
      </div>
      <div>
        <span className={LABEL}>Photo</span>
        <div className="mt-1.5">
          <ImageUploader
            key={category?.id ?? "new"}
            name="image"
            folder="categories"
            max={1}
            initial={category?.image_url && category.image_file_id ? [{ url: category.image_url, fileId: category.image_file_id }] : []}
            error={err.image}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <SubmitButton>{category ? "Save changes" : "Add category"}</SubmitButton>
        {category && <Link href="/admin/categories" className={BTN_SOFT}>Cancel</Link>}
      </div>
    </form>
  );
}
