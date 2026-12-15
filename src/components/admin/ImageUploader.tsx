"use client";

import React, { useRef, useState } from "react";
import type { ProductImage } from "@/lib/admin/types";
import { AdminIcon } from "./AdminIcons";
import { SafeImage } from "./SafeImage";
import { FieldError } from "./ui";

/**
 * Uploads images to our own admin-only route (which stores them in ImageKit)
 * and keeps the list in a hidden field so the form can save it.
 */
export function ImageUploader({
  name,
  folder,
  initial,
  max = 6,
  error,
}: {
  name: string;
  folder: "products" | "categories" | "media";
  initial: ProductImage[];
  max?: number;
  error?: string;
}) {
  const [images, setImages] = useState<ProductImage[]>(initial);
  const [busy, setBusy] = useState(0);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  async function upload(files: FileList | File[]) {
    setMessage("");
    const room = max - images.length;
    const list = Array.from(files).slice(0, Math.max(room, 0));
    if (Array.from(files).length > list.length) {
      setMessage(`You can add up to ${max} images.`);
    }

    for (const file of list) {
      if (file.size > 4 * 1024 * 1024) {
        setMessage(`${file.name} is bigger than 4 MB.`);
        continue;
      }
      setBusy((n) => n + 1);
      try {
        const body = new FormData();
        body.set("file", file);
        body.set("folder", folder);
        const res = await fetch("/api/admin/upload", { method: "POST", body });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Upload failed");
        setImages((prev) => [...prev, { url: json.url, fileId: json.fileId }]);
      } catch (e) {
        setMessage(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setBusy((n) => n - 1);
      }
    }
    if (input.current) input.current.value = "";
  }

  const makeMain = (index: number) =>
    setImages((prev) => [prev[index], ...prev.filter((_, i) => i !== index)]);
  const remove = (index: number) =>
    setImages((prev) => prev.filter((_, i) => i !== index));

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(images)} />

      {images.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((img, i) => (
            <li
              key={img.fileId}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
            >
              <SafeImage src={img.url} width={240} height={180} className="aspect-4/3 w-full object-cover" />
              {i === 0 && max > 1 && (
                <span className="absolute left-2 top-2 rounded-full bg-[#c9510c] px-2 py-0.5 text-[11px] font-semibold text-white shadow">
                  Main
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                {i > 0 ? (
                  <button
                    type="button"
                    onClick={() => makeMain(i)}
                    className="rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-slate-800 hover:bg-white"
                  >
                    Make main
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => remove(i)}
                  aria-label="Remove image"
                  className="rounded-md bg-white/90 p-1 text-red-600 hover:bg-white"
                >
                  <AdminIcon name="trash" className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {images.length < max && (
        <button
          type="button"
          onClick={() => input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            upload(e.dataTransfer.files);
          }}
          className={`${images.length ? "mt-3" : ""} flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
            dragging
              ? "border-[#c9510c] bg-orange-50"
              : "border-slate-300 bg-slate-50 hover:border-[#c9510c] hover:bg-orange-50/50"
          }`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#c9510c] shadow">
            <AdminIcon name="upload" />
          </span>
          <span className="text-sm font-semibold text-[#0f2942]">
            {busy > 0 ? "Uploading…" : "Click or drop images here"}
          </span>
          <span className="text-xs text-slate-500">JPG, PNG or WebP, up to 4 MB each</span>
        </button>
      )}

      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={max > 1}
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => e.target.files && upload(e.target.files)}
      />

      {message && <p className="mt-2 text-xs font-medium text-red-600">{message}</p>}
      <FieldError message={error} />
    </div>
  );
}
