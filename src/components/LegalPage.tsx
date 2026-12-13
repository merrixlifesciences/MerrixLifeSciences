import React from "react";

export interface LegalSection {
  heading: string;
  paragraphs?: React.ReactNode[];
  points?: React.ReactNode[];
}

/** Plain text page used for the privacy policy and the disclaimer. */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="mx-auto max-w-[880px] px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="text-3xl font-bold leading-tight text-[#c9510c] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-sm text-[#627d98]">Last updated: {updated}</p>
      <p className="mt-6 text-lg leading-relaxed text-[#111]">{intro}</p>

      {sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-bold text-[#0f2942]">{section.heading}</h2>
          {section.paragraphs?.map((paragraph, index) => (
            <p key={index} className="mt-3 text-base leading-relaxed text-[#222]">
              {paragraph}
            </p>
          ))}
          {section.points && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#222]">
              {section.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
