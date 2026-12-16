import React from "react";
import { LegalContent } from "@/components/LegalContent";
import { pageMeta } from "@/lib/content/seo";

export function generateMetadata() {
  return pageMeta("privacy");
}

export default function PrivacyPolicyPage() {
  return <LegalContent page="privacy" />;
}
