"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

/**
 * A product's own photos: swipe the large one with a finger (or pick a small
 * one underneath). The swiping is the browser's own sideways scrolling.
 */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const show = (i: number) => {
    const el = track.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="flex h-full min-w-0 flex-col bg-white">
      <div
        ref={track}
        // Keeps the small photos in step while swiping.
        onScroll={(event) => {
          const el = event.currentTarget;
          if (el.clientWidth) setSelected(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex min-h-[240px] flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:min-h-[420px] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <div key={src} className="relative w-full shrink-0 snap-center snap-always">
            <Image
              src={src}
              alt={i === 0 ? name : `${name}, photo ${i + 1}`}
              fill
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <ul className="flex flex-wrap justify-center gap-2 p-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => show(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === selected ? "true" : undefined}
                className={`relative block h-14 w-20 cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition-colors sm:h-16 sm:w-24 ${
                  i === selected ? "border-[#c9510c]" : "border-slate-200 hover:border-[#c9510c]/60"
                }`}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
