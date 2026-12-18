"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { parseImages } from "@/lib/admin/images";
import { Fields, dbMessage, formValues, isSlug, isUuid, slugify, type FormState } from "@/lib/admin/validate";
import { deleteImage } from "@/lib/imagekit";
import { PAGE_MENUS, PAGE_STATUSES, RESERVED_SLUGS, cleanSections } from "@/lib/custom-pages-shared";

export async function saveCustomPage(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const f = new Fields(formData);

  const id = f.uuid("id", "Page", false);
  const title = f.text("title", "Title", { required: true, max: 120 });
  // The address is made from the title unless one is typed.
  let slug = f.text("slug", "Web address", { max: 60 }).toLowerCase().replace(/^\/+/, "");
  if (!slug && title) slug = slugify(title);
  if (!f.errors.title && !f.errors.slug) {
    if (!slug || !isSlug(slug)) f.errors.slug = "Use only small letters, numbers and dashes.";
    else if (RESERVED_SLUGS.has(slug)) f.errors.slug = "The website already uses this address. Choose another.";
  }
  const description = f.text("description", "Short description", { max: 300 });
  const intro = f.text("intro", "Opening paragraph", { max: 2000 });
  const status = f.oneOf("status", "Status", PAGE_STATUSES);
  const menu = f.oneOf("menu", "Menu", PAGE_MENUS);
  const menuLabel = f.text("menu_label", "Menu name", { max: 40 });
  const sort = f.number("sort_order", "Order", { min: 0, max: 9999, integer: true }) ?? 0;
  const banner = parseImages(formData.get("banner"), 1);
  if (banner === null) f.errors.banner = "The photo is not valid. Remove it and upload again.";
  const sections = cleanSections(formData.get("sections"));
  if (sections === null) f.errors.sections = "Up to 30 sections, each with up to 20 points.";

  if (!f.ok || banner === null || sections === null) {
    return { error: "Please fix the highlighted fields.", fieldErrors: f.errors, values: formValues(formData) };
  }

  let oldFileId: string | null = null;
  if (id) {
    const { data } = await supabase.from("custom_pages").select("banner_file_id").eq("id", id).maybeSingle();
    oldFileId = data?.banner_file_id ?? null;
  }

  const row = {
    title,
    slug,
    description: description || null,
    intro: intro || null,
    banner_url: banner[0]?.url ?? null,
    banner_file_id: banner[0]?.fileId ?? null,
    sections,
    status,
    menu,
    menu_label: menuLabel || null,
    sort_order: sort,
  };
  const { error } = id
    ? await supabase.from("custom_pages").update(row).eq("id", id)
    : await supabase.from("custom_pages").insert(row);

  if (error) {
    if (error.code === "23505") {
      return {
        error: "Please fix the highlighted fields.",
        fieldErrors: { slug: "Another page already uses this address." },
        values: formValues(formData),
      };
    }
    return { error: dbMessage(error, "Could not save the page. Try again."), values: formValues(formData) };
  }

  // The old banner is removed from ImageKit once it is replaced or taken off.
  if (oldFileId && oldFileId !== banner[0]?.fileId) await deleteImage(oldFileId);

  updateTag("custom-pages");
  redirect(`/admin/custom-pages?notice=${id ? "saved" : "created"}`);
}

export async function deleteCustomPage(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/custom-pages?notice=error");

  const { data: existing } = await supabase.from("custom_pages").select("banner_file_id").eq("id", id).maybeSingle();
  const { error } = await supabase.from("custom_pages").delete().eq("id", id);
  if (error) redirect("/admin/custom-pages?notice=error");

  if (existing?.banner_file_id) await deleteImage(existing.banner_file_id);
  updateTag("custom-pages");
  redirect("/admin/custom-pages?notice=deleted");
}
