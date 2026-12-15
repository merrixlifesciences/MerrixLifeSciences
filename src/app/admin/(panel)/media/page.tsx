import React from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDate } from "@/lib/admin/format";
import { isImageKitConfigured, listImages } from "@/lib/imagekit";
import { AdminIcon } from "@/components/admin/AdminIcons";
import { ConfirmButton } from "@/components/admin/forms";
import { CopyUrlButton, MediaUpload } from "@/components/admin/MediaTools";
import { SafeImage } from "@/components/admin/SafeImage";
import { CARD, EmptyState, Notice, PageHeader, StatCard } from "@/components/admin/ui";
import { deleteMedia } from "./actions";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function MediaPage({ searchParams }: { searchParams: Search }) {
  await requireAdmin();
  const sp = await searchParams;
  const notice = one(sp.notice);

  if (!isImageKitConfigured()) {
    return (
      <>
        <PageHeader title="Media library" subtitle="Photos stored on ImageKit." />
        <Notice tone="warn">
          ImageKit is not connected yet. Add <strong>IMAGEKIT_PRIVATE_KEY</strong> and{" "}
          <strong>IMAGEKIT_URL_ENDPOINT</strong> to <strong>.env.local</strong>, then restart the site. See ADMIN_SETUP.md.
        </Notice>
      </>
    );
  }

  const files = await listImages(60);

  return (
    <>
      <PageHeader title="Media library" subtitle="Every photo you have uploaded. Copy a link to use it anywhere." />
      <div className="mb-5 space-y-3">
        {notice === "deleted" && <Notice tone="success">Image deleted.</Notice>}
        {notice === "error" && <Notice tone="error">That did not work. Try again.</Notice>}
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard label="Photos shown" value={String(files.length)} hint={files.length >= 60 ? "Latest 60 are shown" : "All uploaded photos"} icon="image" tone="navy" />
        <StatCard label="Size of these photos" value={`${(files.reduce((n, f) => n + f.size, 0) / 1048576).toFixed(1)} MB`} icon="upload" tone="orange" />
      </div>

      <MediaUpload />

      <section className="mt-6">
        {files.length === 0 ? (
          <div className={CARD}>
            <EmptyState icon="image" title="No images yet" text="Upload your first photo above." />
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {files.map((f) => (
              <li key={f.fileId} className={`${CARD} overflow-hidden`}>
                <SafeImage src={f.url} width={320} height={240} className="aspect-4/3 w-full bg-slate-100 object-cover" />
                <div className="p-3">
                  <p className="truncate text-sm font-medium text-[#0f2942]" title={f.name}>{f.name}</p>
                  <p className="text-xs text-slate-500">
                    {(f.size / 1024).toFixed(0)} KB · {formatDate(f.createdAt)}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <CopyUrlButton url={f.url} />
                    <form action={deleteMedia}>
                      <input type="hidden" name="fileId" value={f.fileId} />
                      <ConfirmButton
                        message={`Delete ${f.name}? If a product still uses it, that photo will stop showing.`}
                        className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                        title="Delete image"
                      >
                        <AdminIcon name="trash" className="h-3.5 w-3.5" />
                      </ConfirmButton>
                    </form>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
