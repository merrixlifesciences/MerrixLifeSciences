import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/data/site";
import { SITE_URL } from "@/lib/site-url";

// Lato is the typeface sunpharma.com uses. Next serves it from our own domain.
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} | Advanced Pharma Solutions for a Healthier World`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Delhi-based life sciences and pharmaceutical company delivering compliant formulations, sterile injectables, nutraceuticals, and healthcare products.",
  keywords: [
    "Merrix Life Sciences",
    "Pharmaceuticals New Delhi",
    "Okhla Phase 1 Pharma",
    "DLF Prime Tower Merrix",
    "WHO-GMP Formulations",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-white text-[#102a43]">
        {children}
      </body>
    </html>
  );
}
