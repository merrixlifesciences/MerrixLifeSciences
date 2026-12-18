"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { parseImages } from "@/lib/admin/images";
import {
  Fields,
  dbMessage,
  formValues,
  isSlug,
  isUuid,
  slugify,
  type FormState,
} from "@/lib/admin/validate";
import { deleteImage } from "@/lib/imagekit";

export async function saveCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const f = new Fields(formData);

  const id = f.uuid("id", "Category", false);
  const name = f.text("name", "Name", { required: true, max: 80 });
  // The web address is made automatically from the name, never typed by the user.
  const baseSlug = slugify(name);
  if (name && !baseSlug) f.errors.name = "Use some letters or numbers in the name.";
  const description = f.text("description", "Description", { max: 600 });
  const tagline = f.text("tagline", "Tagline", { max: 80 });
  const hideIfEmpty = f.bool("hide_if_empty");
  const sort = f.number("sort_order", "Order", { min: 0, max: 9999, integer: true }) ?? 0;
  const images = parseImages(formData.get("image"), 1);
  if (images === null) f.errors.image = "The image is not valid. Remove it and upload again.";

  if (!f.ok || images === null) {
    return { error: "Please fix the highlighted fields.", fieldErrors: f.errors, values: formValues(formData) };
  }

  let oldFileId: string | null = null;
  let slug = baseSlug;
  if (id) {
    // Editing: keep the existing web address, so old links keep working.
    const { data } = await supabase.from("categories").select("image_file_id,slug").eq("id", id).maybeSingle();
    oldFileId = data?.image_file_id ?? null;
    if (data?.slug && isSlug(data.slug)) slug = data.slug;
  } else {
    // New: add -2, -3 ... if another category already uses this address.
    const { data: taken } = await supabase.from("categories").select("slug").like("slug", `${baseSlug}%`);
    const used = new Set((taken ?? []).map((r) => r.slug));
    for (let n = 2; used.has(slug) && n < 100; n++) slug = `${baseSlug.slice(0, 55)}-${n}`;
  }

  const row = {
    name,
    slug,
    description: description || null,
    tagline: tagline || null,
    hide_if_empty: hideIfEmpty,
    sort_order: sort,
    image_url: images[0]?.url ?? null,
    image_file_id: images[0]?.fileId ?? null,
  };
  const { error } = id
    ? await supabase.from("categories").update(row).eq("id", id)
    : await supabase.from("categories").insert(row);

  if (error) {
    return { error: dbMessage(error, "Could not save the category. Try again."), values: formValues(formData) };
  }

  if (oldFileId && oldFileId !== images[0]?.fileId) await deleteImage(oldFileId);

  updateTag("catalog");
  redirect(`/admin/categories?notice=${id ? "saved" : "created"}`);
}

export async function deleteCategory(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/categories?notice=error");

  const { count } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_id", id);
  if (count && count > 0) redirect("/admin/categories?notice=in-use");
  // Also in use when products list it as an extra category (column may not exist yet: then no error is checked).
  const { count: extraCount } = await supabase
    .from("products")
    .select("id", { count: "exact", head: true })
    .contains("extra_category_ids", [id]);
  if (extraCount && extraCount > 0) redirect("/admin/categories?notice=in-use");

  const { data: existing } = await supabase.from("categories").select("image_file_id").eq("id", id).maybeSingle();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) redirect("/admin/categories?notice=error");

  if (existing?.image_file_id) await deleteImage(existing.image_file_id);
  updateTag("catalog");
  redirect("/admin/categories?notice=deleted");
}
