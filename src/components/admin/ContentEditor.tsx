"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import type { Field } from "@/lib/content/schema";
import { resetContent, saveContent } from "@/app/admin/(panel)/content/actions";
import { AdminIcon } from "./AdminIcons";
import { AdminSelect } from "./AdminSelect";
import { BTN_DANGER, BTN_PRIMARY, BTN_SOFT, CARD, INPUT, LABEL, Notice } from "./ui";

type Obj = Record<string, unknown>;

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

function blank(fields: Field[]): Obj {
  const o: Obj = {};
  for (const f of fields) {
    if (f.type === "strings" || f.type === "list") o[f.name] = [];
    else if (f.type === "select") o[f.name] = f.options[0];
    else o[f.name] = "";
  }
  return o;
}

function previewUrl(src: string) {
  if (!src) return "";
  return src.startsWith("http") && !src.includes("?") ? `${src}?tr=w-400,q-75` : src;
}

/* ---------- one photo ---------- */
function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function upload(file: File) {
    setMessage("");
    if (file.size > 4 * 1024 * 1024) {
      setMessage("The photo is bigger than 4 MB.");
      return;
    }
    setBusy(true);
    try {
      const body = new FormData();
      body.set("file", file);
      body.set("folder", "media");
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Upload failed");
      onChange(json.url);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-3">
      <div className="h-28 w-40 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl(value)} alt="" className="h-full w-full object-contain" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">No photo</div>
        )}
      </div>
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={BTN_SOFT} disabled={busy} onClick={() => input.current?.click()}>
            {busy ? "Uploading…" : value ? "Change photo" : "Upload photo"}
          </button>
          {value && (
            <button type="button" className={BTN_SOFT} onClick={() => onChange("")}>
              Remove
            </button>
          )}
        </div>
        {message && <p className="text-xs font-medium text-red-600">{message}</p>}
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
        />
      </div>
    </div>
  );
}

/* ---------- list of plain texts ---------- */
function StringsField({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="mt-1.5 space-y-2">
      {value.map((s, i) => (
        <div key={i} className="flex gap-2">
          <input
            className={`${INPUT} mt-0`}
            value={s}
            onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))}
          />
          <button type="button" className={BTN_SOFT} aria-label="Remove line" title="Remove line" onClick={() => onChange(value.filter((_, j) => j !== i))}>
            <AdminIcon name="close" className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" className={BTN_SOFT} onClick={() => onChange([...value, ""])}>
        <AdminIcon name="plus" className="h-4 w-4" />
        Add line
      </button>
    </div>
  );
}

/* ---------- list of rows ---------- */
function ListField({
  field,
  value,
  onChange,
}: {
  field: Extract<Field, { type: "list" }>;
  value: Obj[];
  onChange: (v: Obj[]) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const next = value.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    setOpen(j);
  };

  return (
    <div className="mt-2 space-y-2.5">
      {value.length === 0 && <p className="rounded-xl bg-slate-50 px-3 py-3 text-sm text-slate-500">Nothing here yet.</p>}
      {value.map((row, i) => {
        const isOpen = open === i;
        const title = String(row[field.titleKey] || "").trim() || `New ${field.item}`;
        return (
          <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/60">
            <div className="flex items-center gap-2 px-3 py-2.5">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f2942] text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span className="truncate text-sm font-semibold text-[#0f2942]">{title}</span>
                <span className="ml-auto shrink-0 rounded-lg p-1.5 text-slate-500" title={isOpen ? "Close" : "Edit"}>
                  <AdminIcon name={isOpen ? "close" : "edit"} className="h-4 w-4" />
                </span>
              </button>
              <button type="button" aria-label="Move up" title="Move up" className="rounded-lg px-2 py-1 text-slate-500 hover:bg-white disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)}>
                <AdminIcon name="up" className="h-4 w-4" />
              </button>
              <button type="button" aria-label="Move down" title="Move down" className="rounded-lg px-2 py-1 text-slate-500 hover:bg-white disabled:opacity-30" disabled={i === value.length - 1} onClick={() => move(i, 1)}>
                <AdminIcon name="down" className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${field.item}`}
                title={`Delete ${field.item}`}
                className="rounded-lg px-2 py-1 text-red-600 hover:bg-red-50"
                onClick={() => {
                  if (window.confirm(`Delete this ${field.item}? You can still leave without saving.`)) {
                    onChange(value.filter((_, j) => j !== i));
                    setOpen(null);
                  }
                }}
              >
                <AdminIcon name="trash" className="h-4 w-4" />
              </button>
            </div>
            {isOpen && (
              <div className="grid gap-4 border-t border-slate-200 bg-white p-4 sm:grid-cols-2">
                {field.fields.map((f) => (
                  <div key={f.name} className={f.type === "textarea" || f.type === "list" || f.type === "strings" || f.type === "image" ? "sm:col-span-2" : ""}>
                    <FieldInput
                      field={f}
                      value={row[f.name]}
                      onChange={(v) => onChange(value.map((r, j) => (j === i ? { ...r, [f.name]: v } : r)))}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        className={BTN_SOFT}
        onClick={() => {
          onChange([...value, blank(field.fields)]);
          setOpen(value.length);
        }}
      >
        <AdminIcon name="plus" className="h-4 w-4" />
        Add {field.item}
      </button>
    </div>
  );
}

/* ---------- any field ---------- */
function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const id = `f-${field.name}-${field.label.replace(/\W/g, "")}`;
  const str = typeof value === "string" ? value : "";

  if (field.type === "heading") {
    return (
      <div className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0">
        <h3 className="text-base font-bold text-[#0f2942]">{field.label}</h3>
        {field.hint && <p className="mt-0.5 text-sm text-slate-500">{field.hint}</p>}
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {field.label}
      </label>
      {field.hint && <p className="mt-0.5 text-xs text-slate-500">{field.hint}</p>}

      {(field.type === "text" || field.type === "link") && (
        <input id={id} className={INPUT} value={str} onChange={(e) => onChange(e.target.value)} />
      )}
      {field.type === "textarea" && (
        <textarea id={id} rows={4} className={INPUT} value={str} onChange={(e) => onChange(e.target.value)} />
      )}
      {field.type === "select" && (
        <AdminSelect id={id} className={INPUT} value={str} onChange={onChange}>
          {field.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </AdminSelect>
      )}
      {field.type === "image" && <ImageField value={str} onChange={onChange} />}
      {field.type === "strings" && (
        <StringsField value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />
      )}
      {field.type === "list" && (
        <ListField field={field} value={Array.isArray(value) ? (value as Obj[]) : []} onChange={onChange} />
      )}
    </div>
  );
}

/* ---------- the whole section ---------- */
export function ContentEditor({
  sectionKey,
  fields,
  initial,
  isCustomised,
  inline = false,
  onDirtyChange,
}: {
  sectionKey: string;
  fields: Field[];
  initial: Obj;
  isCustomised: boolean;
  /** Inside a page accordion: plain card, normal (not sticky) save bar. */
  inline?: boolean;
  /** Tells the page when this form has unsaved changes. */
  onDirtyChange?: (dirty: boolean) => void;
}) {
  const [data, setData] = useState<Obj>(() => clone(initial));
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    onDirtyChange?.(dirty);
  }, [dirty, onDirtyChange]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (name: string, v: unknown) => {
    setData((d) => ({ ...d, [name]: v }));
    setDirty(true);
    setMessage(null);
  };

  const save = () =>
    start(async () => {
      const res = await saveContent(sectionKey, JSON.stringify(data));
      if (res.ok) {
        setDirty(false);
        setMessage({ tone: "success", text: "Saved. The website will show it within a minute." });
      } else {
        setMessage({ tone: "error", text: res.error || "Could not save." });
      }
    });

  const reset = () => {
    if (!window.confirm("Remove your changes and go back to the original text for this section?")) return;
    start(async () => {
      const res = await resetContent(sectionKey);
      if (res.ok) {
        window.location.reload();
      } else {
        setMessage({ tone: "error", text: res.error || "Could not reset." });
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className={`${inline ? "rounded-2xl border border-slate-200 bg-white" : CARD} space-y-6 p-5 sm:p-6`}>
        {fields.map((f) => (
          <FieldInput key={f.name} field={f} value={data[f.name]} onChange={(v) => set(f.name, v)} />
        ))}
      </div>

      <div className={`${inline ? "" : "sticky bottom-3 z-10 shadow-lg"} flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 backdrop-blur`}>
        <button type="button" className={BTN_PRIMARY} onClick={save} disabled={pending || !dirty}>
          {pending ? "Saving…" : "Save changes"}
        </button>
        {isCustomised && (
          <button type="button" className={BTN_DANGER} onClick={reset} disabled={pending}>
            Back to original text
          </button>
        )}
        <span className="text-sm text-slate-500">{dirty ? "You have unsaved changes." : "No unsaved changes."}</span>
      </div>

      {message && (
        <Notice tone={message.tone === "success" ? "success" : "error"}>{message.text}</Notice>
      )}
    </div>
  );
}
