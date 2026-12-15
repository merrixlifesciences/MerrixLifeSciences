"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { isContentKey } from "@/lib/content/defaults";
import { getSection } from "@/lib/content/sections";
import { ContentError, checkSection, sanitizeFields } from "@/lib/content/sanitize";

export interface SaveState {
  ok?: boolean;
  error?: string;
  savedAt?: number;
}

export async function saveContent(key: string, payload: string): Promise<SaveState> {
  const { supabase, userId } = await requireAdmin();

  const section = isContentKey(key) ? getSection(key) : undefined;
  if (!section) return { error: "Unknown section." };
  if (payload.length > 400_000) return { error: "That is too much content for one save." };

  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    return { error: "Could not read the form. Refresh the page and try again." };
  }

  try {
    const data = sanitizeFields(section.fields, parsed);
    checkSection(section.key, data);

    const { error } = await supabase
      .from("site_content")
      .upsert({ key: section.key, data, updated_at: new Date().toISOString(), updated_by: userId }, { onConflict: "key" });
    if (error) {
      // Most likely the content table has not been created yet.
      return { error: "Could not save. Has supabase/content.sql been run in Supabase?" };
    }
  } catch (e) {
    if (e instanceof ContentError) return { error: e.message };
    return { error: "Something went wrong while saving." };
  }

  updateTag("content");
  return { ok: true, savedAt: Date.now() };
}

/** Removes the saved version, so the website shows the built-in text again. */
export async function resetContent(key: string): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  if (!isContentKey(key)) return { error: "Unknown section." };
  const { error } = await supabase.from("site_content").delete().eq("key", key);
  if (error) return { error: "Could not reset." };
  updateTag("content");
  return { ok: true, savedAt: Date.now() };
}
