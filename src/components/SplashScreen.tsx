import React from "react";
import Image from "next/image";

// Kept inside the component, not in globals.css: the styles arrive with the page
// itself, so the screen still fades if a stylesheet is old or does not load.
const STYLES = `
@keyframes merrix-splash-out { to { opacity: 0; visibility: hidden; } }
@keyframes merrix-splash-spin { to { transform: rotate(360deg); } }
@keyframes merrix-splash-bar { from { transform: translateX(-100%); } }
.merrix-splash { animation: merrix-splash-out 0.6s ease 2.2s forwards; }
@media (prefers-reduced-motion: no-preference) {
  .merrix-splash-ring { animation: merrix-splash-spin 1.4s linear infinite; }
  .merrix-splash-bar { animation: merrix-splash-bar 2.2s ease-in-out both; }
}
`;

/**
 * Loading screen shown once when the website is opened. It fades out with CSS
 * alone, so it can never stay stuck if a script fails to load.
 */
export function SplashScreen({ logo, name, subtitle }: { logo: string; name: string; subtitle: string }) {
  return (
    <div aria-hidden="true" className="merrix-splash fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
      <style>{STYLES}</style>
      <div className="relative flex h-28 w-28 items-center justify-center">
        <span className="merrix-splash-ring absolute inset-0 rounded-full border-4 border-[#fbdcc6] border-t-[#c9510c]" />
        <Image src={logo} alt="" width={72} height={72} loading="eager" className="h-[72px] w-[72px] rounded-full object-cover" />
      </div>
      <p className="mt-6 text-2xl font-extrabold tracking-wide text-[#0f2942]">{name}</p>
      <p className="mt-1 text-xs font-semibold tracking-[0.3em] text-[#486581]">{subtitle}</p>
      <span className="mt-6 block h-1 w-40 overflow-hidden rounded-full bg-slate-100">
        <span className="merrix-splash-bar block h-full w-full rounded-full bg-[#c9510c]" />
      </span>
    </div>
  );
}
