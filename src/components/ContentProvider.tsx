"use client";

import React, { createContext, useContext } from "react";
import type { ContentMap } from "@/lib/content/defaults";

const ContentContext = createContext<ContentMap | null>(null);

/** Gives client components (menu, banner, forms) the editable website content. */
export function ContentProvider({ value, children }: { value: ContentMap; children: React.ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentMap {
  const value = useContext(ContentContext);
  if (!value) throw new Error("useContent must be used inside <ContentProvider>.");
  return value;
}
