import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import { cleanSections, type CustomPage } from "./custom-pages-shared";

export type PublicPage = Pick<
  CustomPage,
  "slug" | "title" | "description" | "intro" | "banner_url" | "sections" | "menu" | "menu_label" | "sort_order"
>;

/**
 * The pages made in the admin panel that are published. The admin panel refreshes this cache with
 * updateTag("custom-pages") whenever a page changes. If the table is missing or unreachable there
 * are simply no extra pages, so the website never breaks.
 */
export async function getCustomPages(): Promise<PublicPage[]> {
  "use cache";
  cacheTag("custom-pages");
  cacheLife("minutes");

  const supabase = createSupabasePublicClient();
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from("custom_pages")
      .select("slug,title,description,intro,banner_url,sections,menu,menu_label,sort_order")
      .eq("status", "published")
      .order("sort_order")
      .order("created_at");
    if (error || !data) return [];
    return data.map((row) => ({ ...row, sections: cleanSections(row.sections) ?? [] })) as PublicPage[];
  } catch {
    return [];
  }
}
