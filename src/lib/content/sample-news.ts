import { LATEST_INSIGHTS } from "@/data/site";

const plain = (text: string) => text.replace(/\s+/g, " ").trim();

/**
 * True while a news post is still the built-in placeholder. Those announcements
 * never happened, so search engines are not asked to list them.
 */
export const isSampleNews = (item: { slug: string; title: string; fullText: string }) =>
  LATEST_INSIGHTS.some(
    (sample) =>
      sample.slug === item.slug &&
      plain(sample.title) === plain(item.title) &&
      plain(sample.fullText) === plain(item.fullText)
  );
