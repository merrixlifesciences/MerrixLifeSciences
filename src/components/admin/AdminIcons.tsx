import React from "react";

const PATHS = {
  dashboard: ["M3 3h7v9H3Z", "M14 3h7v5h-7Z", "M14 12h7v9h-7Z", "M3 16h7v5H3Z"],
  box: [
    "M21 8 12 3 3 8v8l9 5 9-5Z",
    "M3 8l9 5 9-5",
    "M12 13v8",
  ],
  tag: [
    "M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z",
    "M7.5 7.5h.01",
  ],
  cart: [
    "M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6",
    "M10 21h.01",
    "M18 21h.01",
  ],
  mail: ["M3 5h18v14H3Z", "m3 7 9 6 9-6"],
  image: ["M3 3h18v18H3Z", "M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z", "m21 15-5-5L5 21"],
  logout: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "m16 17 5-5-5-5", "M21 12H9"],
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
  home: ["M3 11 12 3l9 8", "M5 10v10h14V10", "M10 20v-6h4v6"],
  info: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 11v5", "M12 8h.01"],
  layout: ["M3 4h18v6H3Z", "M3 14h8v6H3Z", "M15 14h6v6h-6Z"],
  truck: ["M2 6h12v10H2Z", "M14 9h4l4 4v3h-8", "M6 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z", "M18 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"],
  bulb: ["M9 18h6", "M10 21h4", "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"],
  shield: ["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z", "m9 12 2 2 4-4"],
  heart: ["M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z"],
  briefcase: ["M3 8h18v12H3Z", "M9 8V5h6v3", "M3 13h18"],
  news: ["M4 5h13v14H6a2 2 0 0 1-2-2Z", "M17 9h3v8a2 2 0 0 1-2 2", "M7 9h7", "M7 13h7"],
  sliders: ["M4 7h10", "M18 7h2", "M4 17h2", "M10 17h10", "M16 5v4", "M8 15v4"],
  up: ["m6 15 6-6 6 6"],
  down: ["m6 9 6 6 6-6"],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "m21 21-4.3-4.3"],
  eye: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"],
  edit: ["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"],
  trash: ["M3 6h18", "M8 6V4h8v2", "M19 6l-1 14H6L5 6", "M10 11v6", "M14 11v6"],
  table: ["M3 4h18v16H3Z", "M3 10h18", "M3 15h18", "M9 10v10"],
  menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
  close: ["M6 6l12 12", "M18 6 6 18"],
  alert: ["M12 3 2 21h20Z", "M12 10v5", "M12 18h.01"],
  check: ["m5 12 5 5L20 7"],
  upload: ["M12 16V4", "m6 10 6-6 6 6", "M4 20h16"],
  external: ["M15 3h6v6", "M10 14 21 3", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],
  rupee: ["M6 4h12", "M6 9h12", "M9 4c6 0 6 9 0 9H6l8 7"],
  trend: ["m3 17 6-6 4 4 8-8", "M15 7h6v6"],
  users: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M23 21v-2a4 4 0 0 0-3-3.9", "M16 3.1a4 4 0 0 1 0 7.8"],
  copy: ["M9 9h11v11H9Z", "M5 15H4V4h11v1"],
  print: ["M6 9V3h12v6", "M6 18H4v-7h16v7h-2", "M6 14h12v7H6Z"],
  arrow: ["M5 12h14", "m13 6 6 6-6 6"],
  star: ["m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9Z"],
} as const;

export type AdminIconName = keyof typeof PATHS;

export function AdminIcon({
  name,
  className = "h-5 w-5",
}: {
  name: AdminIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
