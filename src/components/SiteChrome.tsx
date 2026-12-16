import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getCatalog } from "@/lib/catalog";
import { catalogSearchEntries } from "@/data/search";
import { getAllContent } from "@/lib/content/load";
import { ContentProvider } from "@/components/ContentProvider";
import { SplashScreen } from "@/components/SplashScreen";

/** Navbar, page area and footer of the public website. */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const [{ products, categories }, content] = await Promise.all([getCatalog(), getAllContent()]);
  return (
    <ContentProvider value={content}>
      <SplashScreen logo={content.company.logo} name={content.company.shortName} subtitle={content.company.subtitle} />
      <Navbar catalogEntries={catalogSearchEntries(products, categories, content)} />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
    </ContentProvider>
  );
}
