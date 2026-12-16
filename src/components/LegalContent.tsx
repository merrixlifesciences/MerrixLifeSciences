import React from "react";
import { LegalPage } from "./LegalPage";
import { RichText } from "./RichText";
import { getContent } from "@/lib/content/load";
import { fillCompany } from "@/lib/content/helpers";

/** The Privacy Policy or Disclaimer page, written from the admin panel. */
export async function LegalContent({ page }: { page: "privacy" | "disclaimer" }) {
  const [content, company] = await Promise.all([getContent(page), getContent("company")]);
  const fill = (text: string) => fillCompany(text, company);

  return (
    <LegalPage
      title={content.title}
      updated={content.updated}
      intro={fill(content.intro)}
      sections={content.sections.map((section) => {
        const paragraphs = fill(section.text ?? "")
          .split(/\n\s*\n/)
          .filter((p) => p.trim());
        const points = (section.points ?? []).filter(Boolean);
        return {
          heading: section.heading,
          paragraphs: paragraphs.map((p, i) => <RichText key={i} text={p} />),
          points: points.length ? points.map((p, i) => <RichText key={i} text={fill(p)} />) : undefined,
        };
      })}
    />
  );
}
