import React from "react";
import Link from "next/link";
import Image from "next/image";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb,
  backgroundImage = "/images/insight-launch.jpg",
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#fff5ee] border-b border-orange-900/10 py-10 sm:py-14 lg:py-18">
      {/* Background Image + Left Readability Gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff5ee] via-[#fff5ee]/95 sm:via-[#fff5ee]/92 to-[#fff5ee]/65 sm:to-[#fff5ee]/35" />
        <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#486581]">
          <Link href="/" className="hover:text-[#c9510c] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#c9510c]">{breadcrumb}</span>
        </div>

        <div className="mt-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c9510c]">
            <span className="h-0.5 w-6 bg-[#c9510c]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#486581] sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
