import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Advanced Pharma Solutions for a Healthier World`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Delhi-based life sciences and pharmaceutical company delivering compliant formulations, sterile injectables, nutraceuticals, research reagents, and analytical testing services.",
  keywords: [
    "Merrix Life Sciences",
    "Pharmaceuticals New Delhi",
    "Okhla Phase 1 Pharma",
    "DLF Prime Tower Merrix",
    "Contract Testing & Analytical Services",
    "WHO-GMP Formulations",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col overflow-x-clip bg-white text-[#102a43]">
        <Navbar />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
