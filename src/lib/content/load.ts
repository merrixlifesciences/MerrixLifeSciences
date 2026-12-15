import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import { DEFAULTS, mergeContent, type ContentKey, type ContentMap } from "./defaults";

type Saved = Record<string, unknown>;

/**
 * Every saved section from the database, in one request. The admin panel
 * refreshes this cache with updateTag("content") after a save.
 */
async function loadSaved(): Promise<Saved> {
  "use cache";
  cacheTag("content");
  cacheLife("minutes");

  const supabase = createSupabasePublicClient();
  if (!supabase) return {};
  try {
    const { data, error } = await supabase.from("site_content").select("key,data");
    if (error || !data) return {};
    return Object.fromEntries(data.map((r) => [r.key as string, r.data]));
  } catch {
    // Never break the website because the content table is unreachable.
    return {};
  }
}

/** One section of website content. Falls back to the built-in text. */
export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  const saved = await loadSaved();
  return mergeContent(key, saved[key]);
}

/** All sections at once (for components that need several). */
export async function getAllContent(): Promise<ContentMap> {
  const saved = await loadSaved();
  const out = {} as Record<string, unknown>;
  for (const key of Object.keys(DEFAULTS) as ContentKey[]) out[key] = mergeContent(key, saved[key]);
  return out as ContentMap;
}
