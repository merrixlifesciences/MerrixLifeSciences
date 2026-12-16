import React from "react";
import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { getContent } from "@/lib/content/load";

/** The company name after each tab title follows the admin panel. */
export async function generateMetadata(): Promise<Metadata> {
  const { name } = await getContent("company");
  return { title: { default: name, template: `%s | ${name}` } };
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
