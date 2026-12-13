import React from "react";

/** Section title with a short rule under it. */
export function CentredHeading({ children }: { children: string }) {
  return (
    <>
      <h2 className="text-2xl font-bold text-[#c9510c]">
        {children}
      </h2>
      <span className="mx-auto mt-4 block h-px w-[62px] bg-[#c9510c]" />
    </>
  );
}
