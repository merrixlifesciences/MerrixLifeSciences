"use client";

import React from "react";
import { useFormStatus } from "react-dom";
import { BTN_DANGER, BTN_PRIMARY } from "./ui";

export function SubmitButton({
  children,
  pendingText = "Saving…",
  className = BTN_PRIMARY,
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? pendingText : children}
    </button>
  );
}

/** A button that asks "are you sure?" before it submits its form. */
export function ConfirmButton({
  children,
  message,
  className = BTN_DANGER,
  title,
}: {
  children: React.ReactNode;
  message: string;
  className?: string;
  title?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      title={title}
      disabled={pending}
      className={className}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
