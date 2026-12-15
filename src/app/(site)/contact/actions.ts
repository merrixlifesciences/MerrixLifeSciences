"use server";

import { createSupabasePublicClient } from "@/lib/supabase/public";

export type EnquiryResult =
  | { status: "saved" }
  | { status: "mailto" } // database not connected: the form falls back to email
  | { status: "error"; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (data: FormData, key: string, max: number) => {
  const raw = data.get(key);
  return typeof raw === "string" ? raw.trim().slice(0, max) : "";
};

/**
 * Saves a contact form message so it shows up in the admin panel.
 * Anyone can call this, so everything is checked and the database only
 * allows inserting a new enquiry (see supabase/schema.sql).
 */
export async function submitEnquiry(data: FormData): Promise<EnquiryResult> {
  // Hidden field that real visitors never fill in. Bots do.
  if (clean(data, "website", 100)) return { status: "saved" };

  const name = clean(data, "name", 120);
  const email = clean(data, "email", 160);
  const phone = clean(data, "phone", 30);
  const company = clean(data, "company", 120);
  const topic = clean(data, "topic", 80);
  const country = clean(data, "country", 60);
  const city = clean(data, "city", 80);
  const body = clean(data, "message", 1200);

  if (!name || !body || !EMAIL.test(email)) {
    return { status: "error", message: "Please fill in your name, a valid email and a message." };
  }

  const supabase = createSupabasePublicClient();
  if (!supabase) return { status: "mailto" };

  const location = [city, country].filter(Boolean).join(", ");
  const message = (location ? `Location: ${location}\n\n` : "") + body;

  try {
    const { error } = await supabase.from("enquiries").insert({
      name,
      email,
      phone: phone || null,
      company: company || null,
      topic: topic || null,
      message: message.slice(0, 3000),
    });
    if (error) {
      return { status: "error", message: "We could not send your message. Please try again or email us." };
    }
    return { status: "saved" };
  } catch {
    return { status: "error", message: "We could not send your message. Please try again or email us." };
  }
}
