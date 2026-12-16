import "server-only";
import type { Metadata } from "next";
import { getContent } from "./load";
import { fillCompany } from "./helpers";
import { social } from "./social";
import type { ContentMap } from "./defaults";

type SeoPage = {
  [K in keyof ContentMap["seo"]]: K extends `${infer P}Title` ? P : never;
}[keyof ContentMap["seo"]];

const PATHS: Record<SeoPage, string> = {
  home: "/",
  about: "/about",
  products: "/products",
  services: "/services",
  rd: "/rd",
  quality: "/quality",
  responsibility: "/responsibility",
  careers: "/careers",
  contact: "/contact",
  privacy: "/privacy-policy",
  disclaimer: "/disclaimer",
};

/** Browser tab title and search description of one page, from the admin panel. */
export async function pageMeta(page: SeoPage): Promise<Metadata> {
  const [seo, company] = await Promise.all([getContent("seo"), getContent("company")]);
  const title = fillCompany(seo[`${page}Title`], company);
  const description = fillCompany(seo[`${page}Description`], company);
  return {
    // The home title is complete; other pages get the company name added.
    title: page === "home" ? { absolute: title } : title,
    description,
    ...social({
      path: PATHS[page],
      title: page === "home" ? title : `${title} | ${company.name}`,
      description,
      siteName: company.name,
    }),
  };
}
