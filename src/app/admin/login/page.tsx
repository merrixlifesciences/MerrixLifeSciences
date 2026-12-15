import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/auth";
import { getSupabaseEnv } from "@/lib/supabase/config";
import { LoginForm } from "@/components/admin/LoginForm";
import { Notice } from "@/components/admin/ui";

/** Already signed in as admin: go straight to the dashboard. */
async function AlreadySignedIn() {
  if (await getAdmin()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  const configured = getSupabaseEnv() !== null;

  return (
    <div className="admin-root grid min-h-screen bg-[#f3f5f9] lg:grid-cols-[1.1fr_1fr]">
      <Suspense>
        <AlreadySignedIn />
      </Suspense>

      <section className="relative hidden overflow-hidden bg-gradient-to-br from-[#0b2036] via-[#0f2942] to-[#143556] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#c9510c]/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5">
            <Image src="/images/merrix-logo.png" alt="" width={40} height={40} className="h-full w-full object-contain" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-extrabold tracking-wide">MERRIX</p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb27a]">Life Sciences</p>
          </div>
        </div>

        <div className="relative max-w-md">
          <h1 className="text-4xl font-bold leading-tight">
            Run your website, catalogue and enquiries in one place.
          </h1>
          <ul className="mt-8 space-y-3 text-base text-slate-200">
            {["Edit every page of the website", "Add products with photos and details", "Reply to website enquiries"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c9510c] text-xs font-bold">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-slate-400">Authorised staff only.</p>
      </section>

      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/70 bg-white p-8 shadow-[0_24px_60px_-28px_rgba(15,41,66,0.35)] sm:p-10">
          <div className="flex items-center gap-3 lg:hidden">
            <Image src="/images/merrix-logo.png" alt="" width={36} height={36} />
            <span className="text-base font-extrabold tracking-wide text-[#0f2942]">MERRIX ADMIN</span>
          </div>
          <h2 className="mt-6 text-2xl font-bold text-[#0f2942] lg:mt-0">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">Sign in to manage the Merrix website.</p>

          {configured ? (
            <LoginForm />
          ) : (
            <div className="mt-6">
              <Notice tone="warn">
                The database is not connected yet. Add the Supabase keys from{" "}
                <strong>ADMIN_SETUP.md</strong> to <strong>.env.local</strong>, then restart the site.
              </Notice>
            </div>
          )}

          <p className="mt-8 text-center text-sm text-slate-500">
            <Link href="/" className="font-medium text-[#c9510c] hover:underline">
              Back to website
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
