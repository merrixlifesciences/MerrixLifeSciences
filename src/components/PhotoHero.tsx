import React from "react";
import Image from "next/image";

/** Full-width photo with the page title on a see-through panel at the left. */
export function PhotoHero({
  title,
  text,
  image,
  imagePosition = "object-center",
  titleClassName = "text-3xl sm:text-4xl",
  panelClassName = "lg:w-1/2",
  aside,
}: {
  title: string;
  text?: string;
  image: string;
  imagePosition?: string;
  titleClassName?: string;
  /** Width of the see-through panel on wide screens. */
  panelClassName?: string;
  /** Extra content laid over the right side of the photo on wide screens. */
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-100">
      <Image
        src={image}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className={`object-cover ${imagePosition}`}
      />
      {/* The panel sets the height, so long text can never be cut off. */}
      <div
        className={`relative flex min-h-[240px] w-4/5 flex-col justify-center bg-white/75 px-5 py-8 sm:min-h-[320px] sm:w-3/5 sm:px-[4.7vw] lg:min-h-[420px] ${panelClassName}`}
      >
        <h1 className={`font-bold text-[#c9510c] ${titleClassName}`}>
          {title}
        </h1>
        {text && (
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#111] sm:text-lg">
            {text}
          </p>
        )}
      </div>
      {aside && (
        <div className="absolute inset-y-0 right-[5vw] hidden items-center lg:flex">
          {aside}
        </div>
      )}
    </section>
  );
}
