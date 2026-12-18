"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { PRODUCT_STATUSES } from "@/lib/admin/constants";
import type { ProductImage } from "@/lib/admin/types";
import {
  Fields,
  dbMessage,
  formValues,
  isUuid,
  slugify,
  type FormState,
} from "@/lib/admin/validate";
import { deleteImage } from "@/lib/imagekit";
import { parseImages } from "@/lib/admin/images";

const CODE = /^[a-z0-9][a-z0-9-]{1,40}$/;

/** A JSON list of short texts from the form. null = not valid. */
function parseTexts(raw: FormDataEntryValue | null, max: number, maxLen: number): string[] | null {
  try {
    const list: unknown = JSON.parse(typeof raw === "string" && raw ? raw : "[]");
    if (!Array.isArray(list) || list.length > 50) return null;
    const out: string[] = [];
    for (const item of list) {
      if (typeof item !== "string") return null;
      const text = item.replace(/\s+/g, " ").trim();
      if (!text) continue;
      if (text.length > maxLen) return null;
      if (!out.some((t) => t.toLowerCase() === text.toLowerCase())) out.push(text);
    }
    return out.length > max ? null : out;
  } catch {
    return null;
  }
}

/** A JSON list of {label, value} rows. null = not valid or a row is half empty. */
function parsePairs(raw: FormDataEntryValue | null, max: number): { label: string; value: string }[] | null {
  try {
    const list: unknown = JSON.parse(typeof raw === "string" && raw ? raw : "[]");
    if (!Array.isArray(list) || list.length > 50) return null;
    const out: { label: string; value: string }[] = [];
    for (const item of list) {
      if (!item || typeof item !== "object") return null;
      const { label, value } = item as { label?: unknown; value?: unknown };
      if (typeof label !== "string" || typeof value !== "string") return null;
      const l = label.replace(/\s+/g, " ").trim();
      const v = value.replace(/\s+/g, " ").trim();
      if (!l && !v) continue;
      if (!l || !v || l.length > 40 || v.length > 200) return null;
      out.push({ label: l, value: v });
    }
    return out.length > max ? null : out;
  } catch {
    return null;
  }
}

/** Form values to show again after a failed save, with the ticked extra categories kept. */
function productFormValues(formData: FormData): Record<string, string> {
  return {
    ...formValues(formData),
    extra_category_ids: formData.getAll("extra_category_ids").filter((v) => typeof v === "string").join(","),
  };
}

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const f = new Fields(formData);

  const id = f.uuid("id", "Product", false);
  const name = f.text("name", "Name", { required: true, max: 120 });
  let code = f.text("code", "Product code", { max: 41 }).toLowerCase();
  if (!code && name) code = slugify(name).slice(0, 41);
  if (code && !CODE.test(code)) {
    f.errors.code = "Use only small letters, numbers and dashes (2 to 41 characters).";
  } else if (!code && !f.errors.name) {
    f.errors.code = "Product code is required";
  }
  const categoryId = f.uuid("category_id", "Category");
  // Other categories the product is also listed under: only valid ids, not the main one, no repeats.
  const extraCategoryIds = [
    ...new Set(
      formData
        .getAll("extra_category_ids")
        .filter((v): v is string => typeof v === "string" && isUuid(v) && v !== categoryId)
    ),
  ];
  if (extraCategoryIds.length > 8) f.errors.extra_category_ids = "Choose up to 8 extra categories.";
  const dosageForm = f.text("dosage_form", "Dosage form", { max: 120 });
  const packSize = f.text("pack_size", "Pack size", { max: 120 });
  const compliance = f.text("compliance", "Standards", { max: 120 });
  const description = f.text("description", "Description", { max: 1500 });
  const price = f.number("price", "Price", { min: 0, max: 10000000 });
  const stock = f.number("stock", "Stock", { min: 0, max: 10000000, integer: true, required: true });
  const threshold = f.number("low_stock_threshold", "Low stock alert", { min: 0, max: 1000000, integer: true, required: true });
  const status = f.oneOf("status", "Status", PRODUCT_STATUSES);
  const featured = f.bool("featured");
  const images = parseImages(formData.get("images"), 6);
  if (images === null) f.errors.images = "One of the images is not valid. Remove it and upload again.";
  const sizes = parseTexts(formData.get("sizes"), 12, 60);
  if (sizes === null) f.errors.sizes = "Use up to 12 sizes, each up to 60 characters.";
  const highlights = parseTexts(formData.get("highlights"), 8, 140);
  if (highlights === null) f.errors.highlights = "Use up to 8 key points, each up to 140 characters.";
  const extra = parsePairs(formData.get("extra_details"), 12);
  if (extra === null) f.errors.extra_details = "Each detail needs a name (up to 40) and a value (up to 200). Up to 12 details.";

  if (!f.ok || images === null || sizes === null || highlights === null || extra === null) {
    return { error: "Please fix the highlighted fields.", fieldErrors: f.errors, values: productFormValues(formData) };
  }

  const row = {
    code,
    name,
    category_id: categoryId,
    extra_category_ids: extraCategoryIds,
    dosage_form: dosageForm || null,
    pack_size: packSize || null,
    compliance: compliance || null,
    description: description || null,
    price,
    stock,
    low_stock_threshold: threshold,
    status,
    featured,
    images,
    sizes,
    highlights,
    extra_details: extra,
  };

  let oldImages: ProductImage[] = [];
  if (id) {
    const { data: existing } = await supabase.from("products").select("images").eq("id", id).maybeSingle();
    oldImages = (existing?.images as ProductImage[]) ?? [];
  }

  const { error } = id
    ? await supabase.from("products").update(row).eq("id", id)
    : await supabase.from("products").insert(row);

  if (error) {
    return { error: dbMessage(error, "Could not save the product. Try again."), values: productFormValues(formData) };
  }

  // Remove photos that were taken off this product from ImageKit.
  const kept = new Set(images.map((i) => i.fileId));
  await Promise.all(oldImages.filter((i) => !kept.has(i.fileId)).map((i) => deleteImage(i.fileId)));

  updateTag("catalog");
  redirect(`/admin/products?notice=${id ? "saved" : "created"}`);
}

export async function deleteProduct(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/products?notice=error");

  const { data: existing } = await supabase.from("products").select("images").eq("id", id).maybeSingle();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) redirect("/admin/products?notice=error");

  const images = (existing?.images as ProductImage[]) ?? [];
  await Promise.all(images.map((i) => deleteImage(i.fileId)));

  updateTag("catalog");
  redirect("/admin/products?notice=deleted");
}
