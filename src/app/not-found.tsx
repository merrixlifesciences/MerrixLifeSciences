import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-16 text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#c9510c]">Page Not Found</h1>
      <p className="mt-4 max-w-xl text-base text-[#111]">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded bg-[#c9510c] px-5 py-2.5 text-base text-white transition-colors hover:bg-[#a84308]"
      >
        Go to Home
      </Link>
    </section>
    </SiteChrome>
  );
}
