import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { AdminIcon, type AdminIconName } from "@/components/admin/AdminIcons";
import { PAGE_ICONS } from "@/components/admin/pageIcons";
import { PAGES } from "@/lib/content/schema";
import { sectionsOfPage } from "@/lib/content/sections";
import { SafeImage } from "@/components/admin/SafeImage";
import { Badge, CARD, Notice } from "@/components/admin/ui";

export default async function DashboardPage() {
  const { supabase, email } = await requireAdmin();

  const [productsRes, enquiriesRes] = await Promise.all([
    supabase
      .from("products")
      .select("id,code,name,status,stock,low_stock_threshold,images")
      .limit(2000),
    supabase
      .from("enquiries")
      .select("id,name,topic,message,status,created_at")
      .order("created_at", { ascending: false })
      .limit(200),
  ]);

  const failed = productsRes.error || enquiriesRes.error;
  const products = productsRes.data ?? [];
  const enquiries = enquiriesRes.data ?? [];

  const now = new Date();
  const hour = Number(
    now.toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Kolkata" })
  );
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  /* numbers */
  const published = products.filter((p) => p.status === "published").length;
  const lowStock = products
    .filter((p) => p.status !== "archived" && p.stock <= p.low_stock_threshold)
    .sort((a, b) => a.stock - b.stock);
  const newEnquiries = enquiries.filter((e) => e.status === "new");

  const tiles: { label: string; value: string; hint: string; icon: AdminIconName; tile: string; href: string }[] = [
    { label: "New enquiries", value: String(newEnquiries.length), hint: `${enquiries.length} in total`, icon: "mail", tile: "bg-amber-100 text-amber-600", href: "/admin/enquiries?status=new" },
    { label: "Products", value: String(products.length), hint: `${published} live on the website`, icon: "box", tile: "bg-sky-100 text-sky-600", href: "/admin/products" },
    { label: "Live on website", value: String(published), hint: `${products.length - published} not published`, icon: "check", tile: "bg-emerald-100 text-emerald-600", href: "/admin/products?status=published" },
    { label: "Low or out of stock", value: String(lowStock.length), hint: "Products to refill", icon: "alert", tile: "bg-violet-100 text-violet-600", href: "/admin/products?stock=low" },
  ];

  const pageCards = PAGES.map((page) => {
    const sections = sectionsOfPage(page.slug);
    const names = sections.map((x) => x.label);
    const shown = names.slice(0, 4).join(", ");
    return {
      slug: page.slug,
      label: page.slug === "site" ? "Site settings" : page.label,
      count: sections.length,
      summary: names.length > 4 ? `${shown} and more.` : `${shown}.`,
    };
  }).filter((p) => p.count > 0);

  return (
    <div className="space-y-5">
      {/* Welcome banner */}
      <div className="relative isolate flex min-h-40 flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b2036] via-[#0f2942] to-[#16395c] px-4 py-5 text-white shadow-lg sm:px-7 sm:py-6">
        <div className="relative flex min-w-0 gap-3 sm:gap-4">
          <span aria-hidden="true" className="w-1 shrink-0 rounded-full bg-gradient-to-b from-[#ffb27a] to-[#c9510c]/40" />
          <div className="min-w-0">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              {greeting.split(" ")[0]} <span className="text-[#ffb27a]">{greeting.split(" ").slice(1).join(" ")}</span>
            </h1>
            <p className="break-all text-base text-white/90 sm:text-lg">{email}</p>
            <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">
              Manage your website pages, products and enquiries.
            </p>
          </div>
        </div>
        <div className="relative grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#e8690f] to-[#c9510c] px-3 py-3 text-base font-semibold text-white shadow-[0_0_22px_rgba(232,105,15,0.45)] transition hover:brightness-110 sm:px-6"
          >
            <AdminIcon name="plus" className="h-[18px] w-[18px]" /> Add product
          </Link>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-[#0b2036]/60 px-3 py-3 text-base font-semibold transition hover:border-[#ffb27a] hover:text-[#ffb27a] sm:px-6"
          >
            <AdminIcon name="mail" className="h-[18px] w-[18px]" /> Enquiries
          </Link>
        </div>
      </div>

      {failed && (
        <Notice tone="error">
          Some numbers could not be loaded. Check that you ran <strong>supabase/schema.sql</strong> in your Supabase
          project.
        </Notice>
      )}

      {/* Numbers */}
      <ul className="grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
        {tiles.map((t) => (
          <li key={t.label}>
            <Link
              href={t.href}
              className={`${CARD} relative flex h-full flex-col items-center gap-2 overflow-hidden p-3 text-center transition hover:-translate-y-0.5 hover:shadow-lg md:flex-row md:gap-4 md:p-5 md:text-left`}
            >
              <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl md:h-16 md:w-16 ${t.tile}`}>
                <AdminIcon name={t.icon} className="h-6 w-6 md:h-7 md:w-7" />
              </span>
              <span className="relative min-w-0">
                <span className="block truncate text-3xl font-bold leading-none text-[#0f2942] md:text-4xl">{t.value}</span>
                <span className="mt-1.5 block text-xs font-medium leading-snug text-slate-600 sm:text-sm">{t.label}</span>
                <span className="mt-0.5 hidden text-xs text-slate-400 md:block">{t.hint}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Website pages (left) and latest enquiries (right) */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_21rem] 2xl:grid-cols-[minmax(0,1fr)_24rem]">
        <section>
          <h2 className="mb-3 flex items-center gap-3 text-xl font-bold text-[#0f2942] sm:text-2xl">
            <AdminIcon name="edit" className="h-6 w-6 text-[#c9510c]" />
            Website pages
          </h2>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {pageCards.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/admin/pages/${p.slug}`}
                  className={`${CARD} group relative flex h-full items-center gap-3 overflow-hidden p-3 transition hover:-translate-y-0.5 hover:border-[#c9510c]/50 hover:shadow-lg sm:p-4`}
                >
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center self-start rounded-xl bg-[#0f2942] text-[#ffb27a] transition group-hover:bg-[#c9510c] group-hover:text-white">
                    <AdminIcon name={PAGE_ICONS[p.slug] ?? "edit"} className="h-6 w-6" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-lg font-bold leading-snug text-[#0f2942] sm:text-xl">{p.label}</span>
                      <span className="whitespace-nowrap text-sm text-slate-500">· {p.count} sections</span>
                    </span>
                    <span className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600">{p.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 flex items-center gap-3 text-xl font-bold text-[#0f2942] sm:text-2xl">
            <AdminIcon name="mail" className="h-6 w-6 text-[#c9510c]" />
            Latest enquiries
          </h2>
          <div className={`${CARD} p-5 sm:p-6`}>
            {enquiries.length === 0 ? (
              <div className="pb-2 text-center">
                <p className="text-2xl font-bold text-[#0f2942]">No enquiries yet.</p>
                <p className="mx-auto mt-2 max-w-xs text-base text-slate-600">
                  When visitors send the contact form, it will appear here.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {enquiries.slice(0, 5).map((e) => (
                  <li key={e.id} className="py-3 first:pt-0">
                    <Link href={`/admin/enquiries?open=${e.id}`} className="block">
                      <p className="flex items-center justify-between gap-3">
                        <span className="flex min-w-0 items-center gap-2 font-semibold text-[#0f2942]">
                          {e.status === "new" && <span className="h-2 w-2 shrink-0 rounded-full bg-[#c9510c]" />}
                          <span className="truncate">{e.name}</span>
                        </span>
                        <span className="shrink-0 text-sm text-slate-400">
                          {new Date(e.created_at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" })}
                        </span>
                      </p>
                      <p className="line-clamp-2 break-words text-sm text-slate-500">{e.message}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/admin/enquiries"
              className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#e8690f] to-[#c9510c] py-3 text-lg font-semibold text-white shadow-md shadow-[#c9510c]/30 transition hover:brightness-110"
            >
              View all enquiries
            </Link>
          </div>
        </section>
      </div>

      <h2 className="flex items-center gap-3 pt-2 text-xl font-bold text-[#0f2942] sm:text-2xl">
        <AdminIcon name="box" className="h-6 w-6 text-[#c9510c]" />
        Stock
      </h2>

    <section className={`${CARD} overflow-hidden`}>
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="text-base font-semibold text-[#0f2942]">Low stock</h2>
        {lowStock.length > 0 && (
          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
            {lowStock.length}
          </span>
        )}
      </div>
      {lowStock.length === 0 ? (
        <p className="border-t border-slate-100 px-5 py-6 text-sm text-slate-500">
          All products have enough stock. 🎉
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 border-t border-slate-100">
          {lowStock.slice(0, 5).map((p) => {
            const img = (p.images as { url: string }[])[0]?.url;
            return (
              <li key={p.id}>
                <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-50">
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    {img && <SafeImage src={img} width={40} height={40} className="h-full w-full object-cover" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-[#0f2942]">{p.name}</span>
                    <span className="text-xs text-slate-500">{p.code.toUpperCase()}</span>
                  </span>
                  <Badge tone={p.stock === 0 ? "red" : "amber"}>
                    {p.stock === 0 ? "out" : `${p.stock} left`}
                  </Badge>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
    </div>
  );
}
