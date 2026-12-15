import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getCatalog } from "@/lib/catalog";
import { catalogSearchEntries } from "@/data/search";
import { getAllContent } from "@/lib/content/load";
import { ContentProvider } from "@/components/ContentProvider";

/** Navbar, page area, footer and the WhatsApp button of the public website. */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const [{ products, categories }, content] = await Promise.all([getCatalog(), getAllContent()]);
  return (
    <ContentProvider value={content}>
      <Navbar catalogEntries={catalogSearchEntries(products, categories, content)} />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
      <WhatsAppButton />
    </ContentProvider>
  );
}
