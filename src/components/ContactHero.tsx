import Image from "next/image";
import { COMPANY } from "@/data/site";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.addressLine
)}`;

const ACTIONS = [
  { label: "Call us", href: COMPANY.phoneHref, Icon: PhoneIcon },
  { label: "Email us", href: `mailto:${COMPANY.email}`, Icon: MailIcon },
  { label: "Find us on Google Maps", href: MAPS_URL, Icon: MapPinIcon },
];

/** Contact page banner: photo fading into white, with orange curves. */
export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative h-52 sm:h-64 lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src="/images/contact-hero.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-[right_60%]"
        />
        <div className="absolute inset-0 hidden bg-linear-to-r from-white/80 via-white/50 via-30% to-transparent to-50% lg:block" />
      </div>

      {/* Faint hexagons at the top left. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 170"
        className="absolute left-0 top-6 hidden h-44 w-32 text-[#c9510c]/15 lg:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M50 2l22 12v24L50 50 28 38V14zM24 46l22 12v24L24 94 2 82V58zM76 46l22 12v24L76 94 54 82V58zM50 90l22 12v24l-22 12-22-12v-24z" />
      </svg>

      <div className="relative mx-auto flex max-w-[1188px] flex-col justify-center px-4 pb-20 pt-8 sm:px-6 lg:min-h-[420px] lg:pt-12">
        <span aria-hidden="true" className="flex">
          <span className="h-1 w-6 bg-[#f6cdae]" />
          <span className="h-1 w-7 rounded-r bg-[#c9510c]" />
        </span>
        <h1 className="mt-4 text-4xl font-black text-[#0f2942] sm:text-6xl">
          Contact <span className="text-[#c9510c]">Us</span>
        </h1>
        <p className="mt-4 max-w-lg text-base text-[#0f2942] sm:text-lg">
          We&rsquo;re here to listen, support and collaborate.
          <br className="hidden sm:block" /> Get in touch with our team for any
          queries or concerns.
        </p>
        <ul className="mt-6 flex gap-5">
          {ACTIONS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                {...(href === MAPS_URL && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#c9510c] shadow-[0_8px_22px_-8px_rgba(15,41,66,0.3)] transition-colors hover:bg-[#c9510c] hover:text-white"
              >
                <Icon className="h-6 w-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Curves along the bottom edge. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-20 w-2/5 sm:w-1/4"
      >
        <path d="M0 0C50 62 190 92 400 100H0z" fill="#fbe0cb" />
        <path d="M0 30C60 72 180 94 370 100H0z" fill="#fff" />
        <path d="M0 45C60 80 170 96 340 100H0z" fill="#f4a873" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-2/5 lg:h-56 lg:w-[30%]"
      >
        <path d="M400 0C350 105 210 185 0 200h400z" fill="#f9c79b" />
        <path d="M400 34C355 122 235 188 45 200h355z" fill="#fff" />
        <path d="M400 52C362 132 260 190 90 200h310z" fill="#e8690f" />
      </svg>
    </section>
  );
}
