import React from "react";
import { getContent } from "@/lib/content/load";
import { NewsCard } from "./NewsCard";

export async function InsightsSection() {
  const [{ items: LATEST_INSIGHTS }, heads] = await Promise.all([
    getContent("insights"),
    getContent("homeHeadings"),
  ]);
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-[#c9510c]">
          {heads.press}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {LATEST_INSIGHTS.map((item) => (
            <NewsCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
