import type { Metadata } from "next";
import Image from "next/image";
import { PhotoHero } from "@/components/PhotoHero";

export const metadata: Metadata = {
  title: "Innovation",
  description:
    "Formulation research and development at Merrix Life Sciences: our research philosophy, technology and regulatory readiness.",
};

const CARDS = [
  {
    title: "Our Research Philosophy",
    image: "/images/rd-research.jpg",
    text: "We start with the patient. We listen to what healthcare professionals need, then work on medicines that are stable, consistent and easy to use. Quality is designed into a product from the first step, not checked only at the end.",
  },
  {
    title: "Technology",
    image: "/images/rd-technology.jpg",
    text: "Our formulation work covers film-coated and modified-release tablets, sustained release capsules, softgels, lyophilised injections and infusions, from pre-formulation and excipient compatibility to process validation and technology transfer.",
  },
  {
    title: "Regulatory Readiness",
    image: "/images/rd-regulatory.jpg",
    text: "Development is planned around the documents a product needs. This includes stability studies as per ICH guidelines, including Zone IVb conditions, and dossiers in CTD or ACTD format for domestic and export filings.",
  },
];

export default function RdPage() {
  return (
    <>
      <PhotoHero
        title="Innovation"
        text="Our formulation teams work on stable, patient-friendly medicines across oral solids, sterile injectables and nutraceuticals, from early formulation to commercial scale-up."
        image="/images/rd-hero.jpg"
        imagePosition="object-[80%_top] lg:object-[right_10%]"
      />

      <section className="bg-[#f4efec] px-5 py-14 sm:px-[4.7vw] lg:py-20">
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {CARDS.map((card) => (
            <li
              key={card.title}
              className="bg-white shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-[3/2] bg-slate-100">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-[#c9510c]">
                  {card.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#111]">
                  {card.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
