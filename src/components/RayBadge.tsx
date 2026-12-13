import React from "react";

/** Round icon with short rays. */
export function RayBadge({
  children,
  className,
  rayClassName = "",
}: {
  children: React.ReactNode;
  /** Sets the badge size. */
  className: string;
  rayClassName?: string;
}) {
  return (
    <span className={`relative flex shrink-0 items-center justify-center ${className}`}>
      <svg
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${rayClassName}`}
        viewBox="0 0 100 100"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
      >
        {Array.from({ length: 16 }, (_, i) => (
          <line
            key={i}
            x1="50"
            y1="3"
            x2="50"
            y2={i % 2 ? 10 : 16}
            transform={`rotate(${i * 22.5} 50 50)`}
          />
        ))}
      </svg>
      {children}
    </span>
  );
}
