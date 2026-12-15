"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/config";
import type { FormState } from "@/lib/admin/validate";

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!getSupabaseEnv()) {
    return { error: "The database is not connected yet. See ADMIN_SETUP.md." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password || email.length > 160 || password.length > 200) {
    return { error: "Enter your email and password." };
  }

  let supabase;
  try {
    supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      return { error: "Wrong email or password." };
    }

    const { data: row } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();
    if (!row) {
      await supabase.auth.signOut();
      return { error: "This account does not have admin access." };
    }
  } catch {
    return { error: "Could not sign in right now. Try again in a minute." };
  }

  redirect("/admin");
}

export async function signOut() {
  try {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  } catch {
    // Nothing else to clean up.
  }
  redirect("/admin/login");
}
