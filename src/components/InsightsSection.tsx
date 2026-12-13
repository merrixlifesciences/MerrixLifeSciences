import React from "react";
import { LATEST_INSIGHTS } from "@/data/site";
import { NewsCard } from "./NewsCard";

export function InsightsSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-[#c9510c]">
          Press Release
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
