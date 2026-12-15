import React from "react";
import Image from "next/image";
import { resizedImageUrl } from "@/lib/admin/format";

/** ImageKit already resizes and compresses, so Next does not need to. */
export function SafeImage({
  src,
  alt = "",
  width,
  height,
  className,
}: {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      src={resizedImageUrl(src, width * 2)}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      className={className}
    />
  );
}
