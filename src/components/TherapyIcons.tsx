import React from "react";
import Image from "next/image";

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
  | "pills"
  | "diabetes"
  | "critical"
  | "nutra";

/**
 * Pictures live in public/images/therapy, one file per name. Names from earlier
 * versions are kept: "shield" is the vaccine icon and "pills" the OTC and wellness one.
 */
export function TherapyIcon({
  name,
  image,
  className,
}: {
  name: TherapyIconName;
  /** A picture set in the admin panel. Without one, the built-in icon is used. */
  image?: string;
  className?: string;
}) {
  return (
    <Image
      src={image || `/images/therapy/${name}.png`}
      alt=""
      width={240}
      height={240}
      className={className}
    />
  );
}
