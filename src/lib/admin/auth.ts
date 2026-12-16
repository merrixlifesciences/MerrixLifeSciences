import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/config";

export interface AdminSession {
  supabase: SupabaseClient;
  userId: string;
  email: string;
}

/**
 * The signed-in admin, or null. The user is checked with Supabase (not just
 * read from the cookie) and must also be listed in the admin_users table.
 */
export const getAdmin = cache(async (): Promise<AdminSession | null> => {
  // Only ever worked out for a real request: Supabase reads the clock to check
  // the session, which Next.js does not allow while it prepares a page early.
  await connection();
  if (!getSupabaseEnv()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: row } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (!row) return null;

  return { supabase, userId: data.user.id, email: data.user.email ?? "" };
});

/** Use at the top of every admin page and every server action. */
export async function requireAdmin(): Promise<AdminSession> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
