import "server-only";
import { isOwnImageUrl } from "@/lib/imagekit";
import type { Field } from "./schema";

const MAX_TEXT = 300;
const MAX_AREA = 6000;
const MAX_ROWS = 80;
const MAX_STRINGS = 20;

export class ContentError extends Error {}

const LINK = /^(\/[^\s]*|#[^\s]*|https?:\/\/[^\s]+|tel:\+?[0-9 ()-]{5,20}|mailto:[^\s@]+@[^\s@]+)$/i;

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

/**
 * Checks one saved value against its field definition. Unknown fields are
 * dropped, texts are trimmed and limited, links and images must be safe.
 */
export function sanitizeFields(fields: Field[], input: unknown, path = ""): Record<string, unknown> {
  const src = input && typeof input === "object" && !Array.isArray(input) ? (input as Record<string, unknown>) : {};
  const out: Record<string, unknown> = {};

  for (const f of fields) {
    const where = `${path}${f.label}`;
    const v = src[f.name];

    switch (f.type) {
      case "heading":
        break;
      case "text":
        out[f.name] = clean(v, MAX_TEXT);
        break;
      case "textarea":
        out[f.name] = clean(v, MAX_AREA);
        break;
      case "link": {
        const s = clean(v, 500);
        if (s && !LINK.test(s)) throw new ContentError(`${where}: use a link like /about, https://… , tel:+91… or mailto:…`);
        out[f.name] = s;
        break;
      }
      case "image": {
        const s = clean(v, 600);
        if (s && !(/^\/images\/[A-Za-z0-9._\-\/]+$/.test(s) || isOwnImageUrl(s))) {
          throw new ContentError(`${where}: pick a photo with the Upload button.`);
        }
        out[f.name] = s;
        break;
      }
      case "select": {
        const s = clean(v, 60);
        if (!f.options.includes(s)) throw new ContentError(`${where}: choose one of the options.`);
        out[f.name] = s;
        break;
      }
      case "strings": {
        const arr = Array.isArray(v) ? v : [];
        out[f.name] = arr.map((x) => clean(x, MAX_TEXT)).filter(Boolean).slice(0, MAX_STRINGS);
        break;
      }
      case "list": {
        const arr = Array.isArray(v) ? v : [];
        if (arr.length > MAX_ROWS) throw new ContentError(`${where}: at most ${MAX_ROWS} rows.`);
        out[f.name] = arr.map((row, i) => sanitizeFields(f.fields, row, `${f.label} ${i + 1} › `));
        break;
      }
    }
  }
  return out;
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Extra rules that only some sections need. */
export function checkSection(key: string, data: Record<string, unknown>) {
  if (key === "insights") {
    const items = (data.items as { slug: string; title: string }[]) || [];
    const seen = new Set<string>();
    for (const [i, it] of items.entries()) {
      if (!it.title) throw new ContentError(`News post ${i + 1}: title is required.`);
      if (!SLUG.test(it.slug)) throw new ContentError(`News post ${i + 1}: the web address word may only have small letters, numbers and dashes.`);
      if (seen.has(it.slug)) throw new ContentError(`Two news posts use the web address word "${it.slug}".`);
      seen.add(it.slug);
    }
  }
  if (key === "company") {
    const email = String(data.email || "");
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new ContentError("Email is not valid.");
    if (!String(data.name || "")) throw new ContentError("Company name is required.");
  }
  if (key === "navigation") {
    const links = (data.links as { label: string }[]) || [];
    if (links.length === 0) throw new ContentError("Keep at least one main menu link.");
  }
}
