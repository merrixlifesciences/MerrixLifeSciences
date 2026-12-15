import React from "react";
import { AdminIcon, type AdminIconName } from "./AdminIcons";

/** Dark banner at the top of a page editor. "gold" is the part of the title shown in orange. */
export function PageBanner({
  icon,
  title,
  gold,
  text,
  children,
}: {
  icon?: AdminIconName;
  title: string;
  gold?: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative isolate mb-4 flex min-h-28 flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b2036] via-[#0f2942] to-[#16395c] px-4 py-5 text-white shadow-lg sm:px-7">
      <div className="relative flex min-w-0 items-center gap-3 sm:gap-4">
        {icon && (
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-[#e8690f] to-[#c9510c] text-white shadow-[0_0_22px_rgba(232,105,15,0.45)] sm:h-14 sm:w-14">
            <AdminIcon name={icon} className="h-7 w-7" />
          </span>
        )}
        <div className="min-w-0 break-words">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            {title} {gold && <span className="text-[#ffb27a]">{gold}</span>}
          </h1>
          {text && <p className="text-sm text-white/85 sm:text-base">{text}</p>}
        </div>
      </div>
      {children && <div className="relative flex flex-wrap gap-3">{children}</div>}
    </header>
  );
}
