import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getCatalog } from "@/lib/catalog";
import { catalogSearchEntries } from "@/data/search";
import { getAllContent } from "@/lib/content/load";
import { getCustomPages } from "@/lib/custom-pages";
import { productMenu } from "@/lib/content/helpers";
import { ContentProvider } from "@/components/ContentProvider";
import { SplashScreen } from "@/components/SplashScreen";

/** Navbar, page area and footer of the public website. */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const [{ products, categories }, saved, pages] = await Promise.all([getCatalog(), getAllContent(), getCustomPages()]);
  const business = productMenu(categories, saved.navigation.business);

  // Pages made in the admin panel join the menu where their admin settings say.
  const menuLink = (p: (typeof pages)[number]) => ({ label: p.menu_label || p.title, href: `/${p.slug}` });
  const aboutExtra = pages.filter((p) => p.menu === "about").map(menuLink);
  const mainExtra = pages.filter((p) => p.menu === "main").map(menuLink);
  const links = [...saved.navigation.links];
  // Before "Contact", which stays last.
  const contactAt = links.findIndex((l) => l.href === "/contact");
  links.splice(contactAt === -1 ? links.length : contactAt, 0, ...mainExtra);

  const content = {
    ...saved,
    navigation: { ...saved.navigation, business, links, about: [...saved.navigation.about, ...aboutExtra] },
  };
  return (
    <ContentProvider value={content}>
      <SplashScreen logo={content.company.logo} name={content.company.shortName} subtitle={content.company.subtitle} />
      <Navbar catalogEntries={catalogSearchEntries(products, categories, content)} />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
    </ContentProvider>
  );
}
