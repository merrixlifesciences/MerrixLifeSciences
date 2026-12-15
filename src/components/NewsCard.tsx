import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ContentMap } from "@/lib/content/defaults";

type InsightItem = ContentMap["insights"]["items"][number];

export function NewsCard({ item }: { item: InsightItem }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-lg">
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-slate-100">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(max-width: 640px) 90vw, 33vw"
          className="object-cover"
        />
      </div>
      <h3 className="mb-5 mt-5 px-1 text-lg font-bold leading-normal text-[#333]">
        {item.title}
      </h3>
      <Link
        href={`/news/${item.slug}`}
        aria-label={`Read more about ${item.title}`}
        className="mt-auto self-end rounded bg-[#c9510c] px-6 py-3 text-base text-white hover:bg-[#a84308]"
      >
        Read More
      </Link>
    </article>
  );
}
