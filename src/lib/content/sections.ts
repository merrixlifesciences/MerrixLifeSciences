import { SECTIONS, type SectionDef } from "./schema";
import { PAGE_SECTIONS } from "./pageSections";
import { WORD_SECTIONS } from "./wordSections";

/** Sections listed here appear in this order, which follows the page from top to bottom. */
const ORDER = [
  // Home
  "heroFirst",
  "hero",
  "homeIntro",
  "homePurpose",
  "therapies",
  "homeStory",
  "findOutMore",
  "homeHeadings",
];

const rank = (key: string, fallback: number) => {
  const i = ORDER.indexOf(key);
  return i === -1 ? 1000 + fallback : i;
};

/** Every editable section of the website, in the order the admin shows them. */
export const ALL_SECTIONS: SectionDef[] = [...PAGE_SECTIONS, ...SECTIONS, ...WORD_SECTIONS]
  .map((section, index) => ({ section, index }))
  .sort((a, b) => rank(a.section.key, a.index) - rank(b.section.key, b.index))
  .map(({ section }) => section);

export const getSection = (key: string) => ALL_SECTIONS.find((s) => s.key === key);
export const sectionsOfPage = (page: string) => ALL_SECTIONS.filter((s) => s.page === page);
