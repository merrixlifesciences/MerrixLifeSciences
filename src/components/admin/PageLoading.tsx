import React from "react";
import Image from "next/image";

/** Shown in the page area while an admin page is being fetched. */
export function PageLoading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[55vh] flex-col items-center justify-center gap-6">
      <div className="relative flex h-28 w-28 items-center justify-center">
        <span aria-hidden="true" className="merrix-loader-glow absolute inset-0 rounded-full" />
        <span aria-hidden="true" className="merrix-loader-ring absolute inset-0 rounded-full" />
        <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-white p-3 shadow-[0_10px_28px_-10px_rgba(15,41,66,0.45)] ring-1 ring-slate-100">
          <Image src="/images/merrix-logo.png" alt="" width={48} height={48} priority className="h-full w-full object-contain" />
        </span>
      </div>

      <div className="flex flex-col items-center gap-3">
        <p className="flex items-end gap-1 text-sm font-semibold tracking-wide text-[#0f2942]">
          Loading
          <span aria-hidden="true" className="mb-[3px] flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="merrix-loader-dot h-1.5 w-1.5 rounded-full bg-[#c9510c]"
                style={{ animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </span>
        </p>
        <span aria-hidden="true" className="relative block h-1 w-36 overflow-hidden rounded-full bg-slate-200/80">
          <span className="merrix-loader-sweep absolute inset-y-0 left-0 w-2/5 rounded-full bg-gradient-to-r from-[#ffb27a] to-[#c9510c]" />
        </span>
      </div>
    </div>
  );
}
