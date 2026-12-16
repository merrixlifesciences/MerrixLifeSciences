import React from "react";
import { LegalContent } from "@/components/LegalContent";
import { pageMeta } from "@/lib/content/seo";

export function generateMetadata() {
  return pageMeta("disclaimer");
}

export default function DisclaimerPage() {
  return <LegalContent page="disclaimer" />;
}
