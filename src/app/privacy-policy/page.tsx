import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${COMPANY.name} handles the information you share with us.`,
};

const email = (
  <a href={`mailto:${COMPANY.email}`} className="text-[#b04508] underline">
    {COMPANY.email}
  </a>
);

// Draft. A lawyer must review it, and it must be updated if the site starts
// storing form entries, using cookies or adding analytics.
const SECTIONS: LegalSection[] = [
  {
    heading: "Information we receive",
    paragraphs: [
      "We receive information only when you choose to send it to us by email, phone or WhatsApp.",
    ],
    points: [
      "Contact details such as your name, company, city, country, email address and phone number",
      "The content of your enquiry or job application",
      "Details in a side effect or product quality report, which may include health information such as age, sex, medicines taken and what happened",
    ],
  },
  {
    heading: "This website",
    paragraphs: [
      "The contact and job application forms do not save your details on this website. They open your own email app with the message filled in, and nothing reaches us until you press send.",
      "This website does not set cookies of its own and does not use analytics or advertising trackers. The company that hosts it may keep standard technical logs, such as IP address and browser type, to keep it secure and working.",
    ],
  },
  {
    heading: "How we use it",
    points: [
      "To reply to you and provide what you asked for",
      "To assess job applications",
      "To monitor the safety and quality of our medicines",
      "To meet our legal and regulatory duties",
    ],
  },
  {
    heading: "Sharing",
    paragraphs: [
      "We do not sell your information. We share it only with service providers who help us run our business, with partners where needed to answer your request, and with regulators or authorities where the law requires it, including for medicine safety reporting.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep information only as long as we need it for the reason you sent it, or as long as the law requires. Medicine safety records may have to be kept for many years.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      <>
        You can ask to see, correct or delete the information we hold about you,
        withdraw your consent, or raise a complaint, as allowed by applicable
        Indian data protection law. Write to {email}.
      </>,
    ],
  },
  {
    heading: "Other websites and apps",
    paragraphs: [
      "Links on this site, such as WhatsApp and Google Maps, take you to services run by others. Their own privacy policies apply there.",
    ],
  },
  {
    heading: "Changes and contact",
    paragraphs: [
      <>
        We may update this policy, and the date above will change when we do. For
        questions, write to {email} or to {COMPANY.name}, {COMPANY.addressLine}.
      </>,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={`This policy explains what information ${COMPANY.name} receives from you, and what we do with it.`}
      sections={SECTIONS}
    />
  );
}
