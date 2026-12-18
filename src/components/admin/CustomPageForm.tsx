"use client";

import React, { useActionState } from "react";
import Link from "next/link";
import { saveCustomPage } from "@/app/admin/(panel)/custom-pages/actions";
import { PAGE_STATUSES, cleanSections, type CustomPage } from "@/lib/custom-pages-shared";
import { AdminSelect } from "./AdminSelect";
import { ImageUploader } from "./ImageUploader";
import { SectionsEditor } from "./SectionsEditor";
import { SubmitButton } from "./forms";
import { BTN_SOFT, CARD, FieldError, INPUT, LABEL, Notice } from "./ui";

export function CustomPageForm({ page }: { page?: CustomPage }) {
  const [state, action] = useActionState(saveCustomPage, {});
  const err = state.fieldErrors ?? {};
  const v = (key: string, fallback: string | number | null | undefined) =>
    state.values?.[key] ?? (fallback == null ? "" : String(fallback));

  // After a failed save the sections come back as typed, not as last saved.
  const sections = state.values?.sections ? (cleanSections(state.values.sections) ?? []) : (page?.sections ?? []);

  return (
    <form action={action} className="grid grid-cols-1 gap-6 xl:grid-cols-3" noValidate>
      {page && <input type="hidden" name="id" value={page.id} />}

      <div className="space-y-6 xl:col-span-2">
        {state.error && <Notice tone="error">{state.error}</Notice>}

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Page details</h2>
          <div className="mt-4 space-y-5">
            <div>
              <label htmlFor="title" className={LABEL}>Title *</label>
              <input id="title" name="title" required maxLength={120} defaultValue={v("title", page?.title)} className={INPUT} placeholder="e.g. Our Story" />
              <FieldError message={err.title} />
            </div>
            <div>
              <label htmlFor="slug" className={LABEL}>Web address</label>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="font-mono text-sm text-slate-500">/</span>
                <input id="slug" name="slug" maxLength={60} defaultValue={v("slug", page?.slug)} className={`${INPUT} !mt-0 font-mono`} placeholder="our-story (blank = from the title)" />
              </div>
              <p className="mt-1 text-xs text-slate-500">Small letters, numbers and dashes. Changing it later breaks old links to this page.</p>
              <FieldError message={err.slug} />
            </div>
            <div>
              <label htmlFor="intro" className={LABEL}>Opening paragraph</label>
              <textarea id="intro" name="intro" rows={4} maxLength={2000} defaultValue={v("intro", page?.intro)} className={INPUT} placeholder="The first paragraph under the title." />
              <FieldError message={err.intro} />
            </div>
            <div>
              <label htmlFor="description" className={LABEL}>Short description for Google</label>
              <textarea id="description" name="description" rows={2} maxLength={300} defaultValue={v("description", page?.description)} className={INPUT} placeholder="One or two sentences. Shown in search results and when the link is shared." />
              <FieldError message={err.description} />
            </div>
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Content</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500">The page is written as sections. Each can have a heading, text and a bullet list.</p>
          <SectionsEditor key={state.values?.sections ?? "saved"} name="sections" initial={sections} />
          <FieldError message={err.sections} />
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Banner photo</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500">Optional. A wide photo at the top. Best ratio 16:5, for example 1600 x 500 px.</p>
          <ImageUploader
            key={page?.id ?? "new"}
            name="banner"
            folder="media"
            max={1}
            initial={page?.banner_url && page.banner_file_id ? [{ url: page.banner_url, fileId: page.banner_file_id }] : []}
            error={err.banner}
          />
        </section>
      </div>

      <div className="space-y-6">
        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Visibility</h2>
          <div className="mt-4">
            <label htmlFor="status" className={LABEL}>Status</label>
            <AdminSelect id="status" name="status" defaultValue={v("status", page?.status ?? "draft")} className={INPUT}>
              {PAGE_STATUSES.map((s) => (
                <option key={s} value={s} className="capitalize">{s}</option>
              ))}
            </AdminSelect>
            <p className="mt-1 text-xs text-slate-500">Only <strong>published</strong> pages show on the website.</p>
            <FieldError message={err.status} />
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold text-[#0f2942]">Menu</h2>
          <div className="mt-4 space-y-5">
            <div>
              <label htmlFor="menu" className={LABEL}>Show in the menu</label>
              <AdminSelect id="menu" name="menu" defaultValue={v("menu", page?.menu ?? "none")} className={INPUT}>
                <option value="none">Not in the menu</option>
                <option value="about">About Us drop-down</option>
                <option value="main">Main menu (before Contact)</option>
              </AdminSelect>
              <FieldError message={err.menu} />
            </div>
            <div>
              <label htmlFor="menu_label" className={LABEL}>Name in the menu</label>
              <input id="menu_label" name="menu_label" maxLength={40} defaultValue={v("menu_label", page?.menu_label)} className={INPUT} placeholder="Blank = the page title" />
              <FieldError message={err.menu_label} />
            </div>
            <div>
              <label htmlFor="sort_order" className={LABEL}>Order</label>
              <input id="sort_order" name="sort_order" type="number" min={0} max={9999} step={1} defaultValue={v("sort_order", page?.sort_order ?? 0)} className={INPUT} />
              <p className="mt-1 text-xs text-slate-500">Smaller numbers come first in the menu.</p>
              <FieldError message={err.sort_order} />
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
          <SubmitButton className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#d9610f] to-[#c9510c] px-4 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(201,81,12,0.7)] transition hover:from-[#e06a17] hover:to-[#b94a0a] disabled:opacity-60">
            {page ? "Save changes" : "Create page"}
          </SubmitButton>
          <Link href="/admin/custom-pages" className={`${BTN_SOFT} flex-1 py-3`}>Cancel</Link>
        </div>
      </div>
    </form>
  );
}
