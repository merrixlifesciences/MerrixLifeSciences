import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content/load";
import { PhotoHero } from "@/components/PhotoHero";
import { pageMeta } from "@/lib/content/seo";

export function generateMetadata() {
  return pageMeta("services");
}

export default async function ServicesPage() {
  const [COMPANY, hero, intro, { items: SERVICES }, foot, menu] = await Promise.all([
    getContent("company"),
    getContent("servicesHero"),
    getContent("servicesIntro"),
    getContent("servicesList"),
    getContent("servicesFooter"),
    getContent("coreServices"),
  ]);
  // The one-line description of each service is written in "Services in the menu" and matched by its
  // link ("/services#regulatory-support" belongs to the service whose id is "regulatory-support").
  const describe = (id: string) =>
    menu.items.find((item) => item.href.split("#")[1] === id)?.description?.trim() ?? "";
  return (
    <>
      <PhotoHero
        title={hero.title}
        image={hero.image}
        imagePosition="object-[90%_top] lg:object-[right_top]"
        panelClassName="lg:w-[38%] xl:w-[45%]"
      />

      <section className="bg-white py-12 text-base leading-relaxed text-[#111] lg:py-16">
        <div className="mx-auto max-w-[1188px] px-4 sm:px-6">
          <p>{intro.intro}</p>
          <p className="mt-6">{intro.listLead}</p>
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
                {describe(service.id) && <p className="mt-2">{describe(service.id)}</p>}
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-5 inline-flex items-center rounded-lg bg-[#c9510c] px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-[0_6px_16px_-8px_rgba(201,81,12,0.8)] transition-colors hover:bg-[#a84308] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c9510c]/30"
                >
                  {intro.enquirePrefix} {service.title}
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
            {foot.queryLead}{" "}
            <a
              href={`mailto:${COMPANY.email}`}
              className="break-words text-[#b04508] underline"
            >
              {COMPANY.email}
            </a>{" "}
            {foot.querySuffix}
          </p>
          <p className="mt-6">{foot.closing}</p>
        </div>
      </section>
    </>
  );
}
