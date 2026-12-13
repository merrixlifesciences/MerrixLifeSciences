import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/data/site";
import { PhotoHero } from "@/components/PhotoHero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Merrix Life Sciences services: product development, regulatory support, distribution and market access, and technical consulting.",
};

// The ids match the links in the Services menu (CORE_SERVICES).
const SERVICES = [
  {
    id: "product-development",
    title: "Product Development",
    image: "/images/service-development.jpg",
    imageAlt: "A team discussing medicine packaging designs at a table",
    points: [
      "Dosage form design and optimisation for oral solids, liquids and sterile injectables",
      "Pre-formulation and excipient compatibility studies",
      "Real-time and accelerated stability studies as per ICH guidelines",
      "Pilot scale-up, technology transfer and commercial batch validation",
    ],
  },
  {
    id: "regulatory-support",
    title: "Regulatory Support",
    image: "/images/service-regulatory.jpg",
    imageAlt: "A woman reviewing a thick document file at her desk",
    points: [
      "CTD and ACTD dossier compilation and review",
      "CDSCO and state licensing documentation",
      "Post-approval variations and pharmacovigilance support",
    ],
  },
  {
    id: "distribution",
    title: "Distribution & Market Access",
    image: "/images/service-distribution.jpg",
    imageAlt: "A worker loading medicine cartons into a refrigerated delivery van",
    points: [
      "Supply to hospitals, institutions and distributors",
      "Temperature-monitored storage, logistics and dispatch",
      "Tender fulfilment",
      "Export documentation and customs compliance",
    ],
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    image: "/images/service-consulting.jpg",
    imageAlt: "A senior consultant guiding a colleague on a medicine packing floor",
    points: [
      "Mock regulatory inspections and gap remediation",
      "Quality system procedures (SOPs) and staff training",
      "Root-cause analysis and corrective action support",
      "GMP readiness assessments",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PhotoHero
        title="Services"
        image="/images/services-hero.jpg"
        imagePosition="object-[90%_top] lg:object-[right_top]"
        panelClassName="lg:w-[38%] xl:w-[45%]"
      />

      <section className="bg-white py-12 text-base leading-relaxed text-[#111] lg:py-16">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <p>
            Merrix Life Sciences supports healthcare organisations, distributors
            and pharmaceutical companies beyond our own products. Our team in New
            Delhi helps with product development, regulatory documentation,
            distribution and technical consulting.
          </p>
          <p className="mt-6">We offer the following services:</p>

          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
            >
              <div>
                <h2 className="text-xl font-bold text-[#c9510c]">
                  {service.title}
                </h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-3 inline-block text-base text-[#b04508] underline"
                >
                  Enquire about {service.title}
                </Link>
              </div>
              <div
                className={`relative aspect-4/3 overflow-hidden rounded-xl bg-slate-100 ${
                  index % 2 ? "lg:order-first" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 570px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}

          <p className="mt-12">
            Please write to us at{" "}
            <a
              href={`mailto:${COMPANY.email}`}
              className="break-words text-[#b04508] underline"
            >
              {COMPANY.email}
            </a>{" "}
            for any further queries.
          </p>
          <p className="mt-6">
            Tell us what you need, and we will discuss the scope, the documents
            required and the timeline with you before any work begins.
          </p>
        </div>
      </section>
    </>
  );
}
