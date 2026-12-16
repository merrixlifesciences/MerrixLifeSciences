import React from "react";

/** Shown in the page area while an admin page is being fetched. */
export function PageLoading() {
  return (
    <div role="status" className="flex min-h-[50vh] items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#c9510c]" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
