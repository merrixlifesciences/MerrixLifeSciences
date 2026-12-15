import type { Metadata } from "next";
import Image from "next/image";
import { getContent } from "@/lib/content/load";
import { PhotoHero } from "@/components/PhotoHero";

export const metadata: Metadata = {
  title: "Innovation",
  description:
    "Formulation research and development at Merrix Life Sciences: our research philosophy, technology and regulatory readiness.",
};

export default async function RdPage() {
  const [hero, { items: CARDS }] = await Promise.all([getContent("rdHero"), getContent("rdCards")]);
  return (
    <>
      <PhotoHero
        title={hero.title}
        text={hero.text}
        image={hero.image}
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
