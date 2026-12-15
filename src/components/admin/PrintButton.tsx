"use client";

import React from "react";
import { AdminIcon } from "./AdminIcons";
import { BTN_SOFT } from "./ui";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={BTN_SOFT}>
      <AdminIcon name="print" className="h-4 w-4" /> Print
    </button>
  );
}
