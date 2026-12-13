import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Terms on which the information on the ${COMPANY.name} website is provided.`,
};

// Draft. A lawyer must review it before the site goes live.
const SECTIONS: LegalSection[] = [
  {
    heading: "Not medical advice",
    paragraphs: [
      "Nothing on this website is medical advice, or a substitute for advice from a registered medical practitioner. Do not start, stop or change a medicine because of what you read here.",
      "Prescription medicines should be used only as prescribed by a registered medical practitioner.",
    ],
  },
  {
    heading: "Products",
    paragraphs: [
      "Product information is for general reference. Products, dosage forms and approvals may differ from country to country, and a product shown here may not be available or approved where you are. Always read the label and the package insert.",
    ],
  },
  {
    heading: "Accuracy",
    paragraphs: [
      "We try to keep this website correct and up to date, but we do not promise that it is complete or free of errors. We may change it at any time. To the extent the law allows, we are not liable for loss arising from reliance on it.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "We do not control websites we link to and are not responsible for their content.",
    ],
  },
  {
    heading: "Ownership",
    paragraphs: [
      `The text, logo and design of this website belong to ${COMPANY.name} or are used with permission. Names and marks of other organisations belong to their owners.`,
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "This website and these terms are governed by the laws of India, and the courts at New Delhi have jurisdiction.",
    ],
  },
  {
    heading: "Side effects and complaints",
    paragraphs: [
      <>
        To report a side effect or a product quality problem, see our{" "}
        <Link href="/contact" className="text-[#b04508] underline">
          contact page
        </Link>
        .
      </>,
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="December 2026"
      intro={`Please read this before using the ${COMPANY.name} website. By using it, you accept the terms below.`}
      sections={SECTIONS}
    />
  );
}
