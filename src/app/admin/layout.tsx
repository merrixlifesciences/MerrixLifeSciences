import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Merrix Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
