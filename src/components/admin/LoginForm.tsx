"use client";

import React, { useActionState, useState } from "react";
import { signIn } from "@/app/admin/actions";
import { BTN_PRIMARY, INPUT, LABEL, Notice } from "./ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="mt-8 space-y-5" noValidate>
      {state.error && <Notice tone="error">{state.error}</Notice>}

      <div>
        <label htmlFor="email" className={LABEL}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={160}
          className={INPUT}
          placeholder="you@merrixlifesciences.com"
        />
      </div>

      <div>
        <label htmlFor="password" className={LABEL}>
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            required
            maxLength={200}
            className={`${INPUT} pr-16`}
            placeholder="Your password"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            className="absolute inset-y-0 right-0 mt-1.5 px-3.5 text-xs font-semibold text-slate-500 hover:text-[#c9510c]"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button type="submit" disabled={pending} className={`${BTN_PRIMARY} w-full py-3`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
