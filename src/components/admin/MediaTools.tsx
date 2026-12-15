"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminIcon } from "./AdminIcons";
import { BTN_SOFT } from "./ui";

/** Drop zone for the media library. Refreshes the page when uploads finish. */
export function MediaUpload() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");

  async function upload(files: FileList | File[]) {
    setBusy(true);
    setMessage("");
    for (const file of Array.from(files).slice(0, 10)) {
      if (file.size > 4 * 1024 * 1024) {
        setMessage(`${file.name} is bigger than 4 MB.`);
        continue;
      }
      const body = new FormData();
      body.set("file", file);
      body.set("folder", "media");
      try {
        const res = await fetch("/api/admin/upload", { method: "POST", body });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Upload failed");
      } catch (e) {
        setMessage(e instanceof Error ? e.message : "Upload failed");
      }
    }
    setBusy(false);
    if (input.current) input.current.value = "";
    router.refresh();
  }

  return (
    <div>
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
        className={`flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-4 py-10 text-center transition ${
          dragging ? "border-[#c9510c] bg-orange-50" : "border-slate-300 bg-white hover:border-[#c9510c] hover:bg-orange-50/50"
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-[#c9510c]">
          <AdminIcon name="upload" className="h-6 w-6" />
        </span>
        <span className="text-sm font-semibold text-[#0f2942]">{busy ? "Uploading…" : "Click or drop images to upload"}</span>
        <span className="text-xs text-slate-500">JPG, PNG or WebP, up to 4 MB each</span>
      </button>
      <input
        ref={input}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => e.target.files && upload(e.target.files)}
      />
      {message && <p className="mt-2 text-xs font-medium text-red-600">{message}</p>}
    </div>
  );
}

export function CopyUrlButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          window.prompt("Copy this link", url);
        }
      }}
      className={`${BTN_SOFT} flex-1 px-3 py-2 text-xs`}
    >
      <AdminIcon name={copied ? "check" : "copy"} className="h-3.5 w-3.5" />
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
