import React from "react";

export type TherapyIconName =
  | "brain"
  | "heart"
  | "stomach"
  | "bandage"
  | "eye"
  | "lungs"
  | "female"
  | "urinary"
  | "cell"
  | "skin"
  | "shield"
  | "kidneys"
  | "pills";

/** A circle written as a path, so every part of an icon is a path. */
const dot = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

/**
 * Two-colour outline icons on a 48 x 48 grid. `main` takes the text colour and
 * `accent` is drawn in orange.
 */
const ICONS: Record<TherapyIconName, { main: string[]; accent: string[] }> = {
  // Head in profile with a brain
  brain: {
    main: [
      "M14 44v-8c-4-3-6.5-8-6.5-13.5C7.500 12.500 15 5 24.500 5S40 12 40 21l3.500 7.500c.5 1.100-.1 2-1.200 2H40V35c0 2.500-2 4-4.500 4H31v5",
    ],
    accent: [
      "M18.500 27c-2.800 0-4.800-2-4.800-4.400 0-1.800 1-3.200 2.500-3.900.1-3 2.600-5 5.500-4.600 1.400-1.600 4.800-1.600 6.400 0 2.900-.3 5.400 1.900 5.200 4.700 1.500.7 2.400 2.200 2.100 3.900-.3 2.500-2.400 4.300-5.100 4.300-1.200 1.500-3.900 1.800-5.500.5-1.600 1.100-4.800 1.100-6.300-.5Z",
      "M24.500 15c-1.800 2 1.800 4 0 6s1.800 4 0 6.500",
    ],
  },
  // Anatomical heart
  heart: {
    main: [
      "M20 16c-5.500 0-9.500 4-9.500 10 0 8 8 14 17.500 18 6-4 10-10 10-17 0-6-4-10.500-9-10.500-2 0-3.500.5-5 1.500-1-1.300-2.300-2-4-2Z",
      "M23 16.500V10c0-3.700 3-6 6.500-6S36 6.300 36 10v8",
      "M28.500 16.500V11c0-.8.6-1.500 1.500-1.500s1.500.7 1.500 1.500v5.5",
      "M15 17V6M19.500 16V6",
    ],
    accent: ["M24 23c0 5 3 7 5.500 10", "M26.500 28c2.500 0 4.500-1 6-3.5", "M24.500 26c-2 2-4.500 2.500-7 2"],
  },
  // Stomach with acid
  stomach: {
    main: [
      "M27 4v8c1.500-1.500 4-3 7-3 5.500 0 9 6 9 14 0 10.500-8.500 18-20 18-4 0-7.500-1-10-3-1.500-1.200-2.500-.5-2.500 1.500V44",
      "M20 4v12c0 4-2 5.500-6 7.500C8.500 26.500 4 31 4 38v6",
    ],
    accent: ["M17 28c2.500-2 5-2 7.500 0s5 2 7.500 0 4-2 6-1", dot(22, 34.500, 1.600), dot(30, 33.500, 2.200)],
  },
  // Scalpel and stitches
  bandage: {
    main: [
      "M5 38.500 21 22.500l5 5L10 43.500a3.500 3.500 0 0 1-5-5Z",
      "M21 22.500 36 7.500c2.500-2.500 7-2.500 7 2C43 19 35 27.500 26 27.500Z",
    ],
    accent: ["M25 39h19", "M29 35.500v7M34.500 35.500v7M40 35.500v7"],
  },
  // Eye with lashes
  eye: {
    main: ["M4 28s7-12 20-12 20 12 20 12-7 12-20 12S4 28 4 28Z", "M24 8v5M12 11l3 5M36 11l-3 5"],
    accent: [dot(24, 28, 7), dot(24, 28, 2)],
  },
  // Lungs and windpipe
  lungs: {
    main: [
      "M19 12C12 13 5 24 5 35c0 5 2 8 5.500 8C16 43 21 40 21 35v-7",
      "M29 12c7 1 14 12 14 23 0 5-2 8-5.500 8C32 43 27 40 27 35v-7",
    ],
    accent: ["M24 5v16", "M24 19l-6 6v5", "M24 19l6 6v5", "M18 25l-5 2M30 25l5 2"],
  },
  // Uterus and ovaries
  female: {
    main: [
      "M15 16c5-3 13-3 18 0 0 9-4 13-5.500 17v11h-7V33C19 29 15 25 15 16Z",
      "M15 17c-3-6-10-7-11.500-2-.8 3 .5 5.5 3 7",
      "M33 17c3-6 10-7 11.500-2 .8 3-.5 5.5-3 7",
    ],
    accent: [dot(9.500, 27, 4), dot(38.500, 27, 4), "M20 19c2.500 1 5.500 1 8 0l-4 9Z"],
  },
  // Urinary bladder
  urinary: {
    main: [
      "M24 21c-8 0-13 4-13 10 0 5 5 9 10 10v3h6v-3c5-1 10-5 10-10 0-6-5-10-13-10Z",
      "M13 4c0 8 2 15 6 19M35 4c0 8-2 15-6 19",
    ],
    accent: ["M24 26c-2.500 3.500-4 5.500-4 7.500a4 4 0 0 0 8 0c0-2-1.500-4-4-7.500Z"],
  },
  // Awareness ribbon
  cell: {
    main: ["M24 18c-2-2.500-3.500-4.500-3.500-6.500a3.500 3.500 0 0 1 7 0c0 2-1.500 4-3.500 6.500Z"],
    accent: [
      "M15 44 9 39.500 21 23c-3.500-4.500-5-7.500-5-11 0-4.500 3.500-8 8-8s8 3.500 8 8c0 3.500-1.500 6.500-5 11l12 16.500-6 4.500-9-13Z",
    ],
  },
  // Skin layers with hair
  skin: {
    main: [
      "M4 23c3.500-2.500 6.500-2.500 10 0s6.500 2.500 10 0 6.500-2.500 10 0 6.500 2.500 10 0v21H4Z",
      "M4 34c3.500 2 6.500 2 10 0s6.500-2 10 0 6.500 2 10 0 6.500-2 10 0",
    ],
    accent: ["M15 4c5 6 5 12 3.500 20v13", dot(18.500, 39.500, 2.500), "M31 9c3 5 3 9 1.500 15"],
  },
  // Germ
  shield: {
    main: [
      dot(24, 24, 11),
      "M24 13V8M24 35v5M13 24H8M35 24h5",
      "M31.800 16.200l3.500-3.500M16.200 16.200l-3.500-3.5M31.800 31.800l3.500 3.500M16.200 31.800l-3.500 3.5",
      dot(24, 5.800, 2.200),
      dot(24, 42.200, 2.200),
      dot(5.800, 24, 2.200),
      dot(42.200, 24, 2.200),
      dot(36.900, 11.100, 2.200),
      dot(11.100, 11.100, 2.200),
      dot(36.900, 36.900, 2.200),
      dot(11.100, 36.900, 2.200),
    ],
    accent: [dot(21, 21, 3), dot(28, 27, 2.200), dot(21, 29.500, 1)],
  },
  // Pair of kidneys
  kidneys: {
    main: [
      "M14 7C7.500 7 4 13 4 20s4 12 10 12c4 0 6-3 6-6 0-2.500-3-3-3-6s3.500-3 3.500-7S18 7 14 7Z",
      "M34 7c6.500 0 10 6 10 13s-4 12-10 12c-4 0-6-3-6-6 0-2.500 3-3 3-6s-3.500-3-3.500-7S30 7 34 7Z",
    ],
    accent: ["M17 20c4 1 5 6 5 13v11", "M31 20c-4 1-5 6-5 13v11"],
  },
  // Medicine bottle and capsule
  pills: {
    main: [
      "M7 14h21v26a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z",
      "M10 5h15v9H10Z",
      "M33 29a5 5 0 0 1 10 0v10a5 5 0 0 1-10 0ZM33 34h10",
    ],
    accent: ["M17.500 22v13M11 28.500h13"],
  },
};

export function TherapyIcon({
  name,
  className,
}: {
  name: TherapyIconName;
  className?: string;
}) {
  const { main, accent } = ICONS[name];
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {main.map((d) => (
        <path key={d} d={d} />
      ))}
      <g className="stroke-[#c9510c] group-hover:stroke-[#ffab70] group-focus-visible:stroke-[#ffab70]">
        {accent.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
