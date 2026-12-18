import React from "react";
import Link from "next/link";
import { AdminIcon, type AdminIconName } from "./AdminIcons";

/* ---------- shared class names ---------- */
export const CARD =
  "rounded-2xl border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(15,41,66,0.04),0_8px_24px_-12px_rgba(15,41,66,0.12)]";
export const LABEL = "block text-sm font-semibold text-[#0f2942]";
export const INPUT =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#c9510c] focus:outline-none focus:ring-4 focus:ring-[#c9510c]/15 disabled:bg-slate-50";
export const BTN =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c9510c]/30 disabled:cursor-not-allowed disabled:opacity-60";
export const BTN_PRIMARY = `${BTN} bg-gradient-to-b from-[#d9610f] to-[#c9510c] text-white shadow-[0_6px_16px_-6px_rgba(201,81,12,0.7)] hover:from-[#e06a17] hover:to-[#b94a0a]`;
export const BTN_DARK = `${BTN} bg-[#0f2942] text-white hover:bg-[#143556]`;
export const BTN_SOFT = `${BTN} border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50`;
export const BTN_DANGER = `${BTN} border border-red-200 bg-red-50 text-red-700 hover:bg-red-100`;
export const TH =
  "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500";
export const TD = "px-4 py-3.5 text-sm text-slate-700";

/* ---------- page header ---------- */
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0f2942] sm:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ---------- badges ---------- */
const TONES = {
  gray: "bg-slate-100 text-slate-700 ring-slate-200",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  red: "bg-red-50 text-red-700 ring-red-200",
  blue: "bg-sky-50 text-sky-700 ring-sky-200",
  purple: "bg-violet-50 text-violet-700 ring-violet-200",
  orange: "bg-orange-50 text-[#b04508] ring-orange-200",
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone = "gray", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${TONES[tone]}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
}

export const ORDER_TONE: Record<string, Tone> = {
  pending: "amber",
  confirmed: "blue",
  shipped: "purple",
  delivered: "green",
  cancelled: "red",
};
export const PAYMENT_TONE: Record<string, Tone> = {
  unpaid: "red",
  partial: "amber",
  paid: "green",
  refunded: "gray",
};
export const PRODUCT_TONE: Record<string, Tone> = {
  published: "green",
  draft: "amber",
  archived: "gray",
};
export const ENQUIRY_TONE: Record<string, Tone> = {
  new: "orange",
  contacted: "blue",
  closed: "gray",
};

/* ---------- stat card ---------- */
export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "orange",
  href,
}: {
  label: string;
  value: string;
  hint?: string;
  icon: AdminIconName;
  tone?: "orange" | "navy" | "green" | "violet";
  href?: string;
}) {
  const chip = {
    orange: "from-[#ffb27a] to-[#c9510c]",
    navy: "from-[#3d7ab5] to-[#0f2942]",
    green: "from-[#4ade80] to-[#15803d]",
    violet: "from-[#a78bfa] to-[#6d28d9]",
  }[tone];
  const body = (
    <div className={`${CARD} relative h-full overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-14px_rgba(15,41,66,0.28)]`}>
      <div
        aria-hidden="true"
        className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${chip} opacity-10`}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 truncate text-3xl font-bold tracking-tight text-[#0f2942]">
            {value}
          </p>
          {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
        </div>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${chip} text-white shadow-lg shadow-black/10`}
        >
          <AdminIcon name={icon} />
        </span>
      </div>
    </div>
  );
  return href ? (
    <Link href={href} className="block h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c9510c]/30 rounded-2xl">
      {body}
    </Link>
  ) : (
    body
  );
}

/* ---------- empty state ---------- */
export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon: AdminIconName;
  title: string;
  text?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#c9510c]">
        <AdminIcon name={icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-[#0f2942]">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-slate-500">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/* ---------- notices ---------- */
export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "error" | "success" | "warn";
  children: React.ReactNode;
}) {
  const styles = {
    info: "border-sky-200 bg-sky-50 text-sky-900",
    error: "border-red-200 bg-red-50 text-red-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    warn: "border-amber-200 bg-amber-50 text-amber-900",
  }[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}

export function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1 text-xs font-medium text-red-600">{message}</p> : null;
}

/* ---------- charts (plain SVG, rendered on the server) ---------- */
export function BarChart({
  data,
  height = 180,
  format = (n: number) => String(n),
}: {
  data: { label: string; value: number }[];
  height?: number;
  format?: (n: number) => string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const barW = 100 / data.length;
  return (
    <div>
      <svg
        viewBox={`0 0 100 ${height / 4}`}
        preserveAspectRatio="none"
        className="w-full"
        style={{ height }}
        role="img"
        aria-label="Bar chart"
      >
        <defs>
          <linearGradient id="bar-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8690f" />
            <stop offset="100%" stopColor="#c9510c" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line
            key={g}
            x1="0"
            x2="100"
            y1={(height / 4) * (1 - g)}
            y2={(height / 4) * (1 - g)}
            stroke="#e2e8f0"
            strokeWidth="0.3"
            vectorEffect="non-scaling-stroke"
            strokeDasharray="2 3"
          />
        ))}
        {data.map((d, i) => {
          const h = (d.value / max) * (height / 4 - 2);
          return (
            <rect
              key={i}
              x={i * barW + barW * 0.2}
              y={height / 4 - h}
              width={barW * 0.6}
              height={Math.max(h, d.value > 0 ? 0.6 : 0)}
              rx="0.8"
              fill="url(#bar-fill)"
            >
              <title>{`${d.label}: ${format(d.value)}`}</title>
            </rect>
          );
        })}
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-slate-400">
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}

export function Donut({
  slices,
}: {
  slices: { label: string; value: number; color: string }[];
}) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  const r = 15.9155;
  let offset = 25;
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <svg viewBox="0 0 42 42" className="h-36 w-36 shrink-0" role="img" aria-label="Orders by status">
        <circle cx="21" cy="21" r={r} fill="none" stroke="#f1f5f9" strokeWidth="5" />
        {total > 0 &&
          slices.map((s) => {
            const pct = (s.value / total) * 100;
            const el = (
              <circle
                key={s.label}
                cx="21"
                cy="21"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="5"
                strokeDasharray={`${pct} ${100 - pct}`}
                strokeDashoffset={offset}
              />
            );
            offset -= pct;
            return el;
          })}
        <text x="21" y="22.5" textAnchor="middle" className="fill-[#0f2942] text-[7px] font-bold">
          {total}
        </text>
        <text x="21" y="28" textAnchor="middle" className="fill-slate-400 text-[2.6px]">
          ORDERS
        </text>
      </svg>
      <ul className="w-full space-y-2 text-sm">
        {slices.map((s) => (
          <li key={s.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 capitalize text-slate-600">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="font-semibold text-[#0f2942]">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
