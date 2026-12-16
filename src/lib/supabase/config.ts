/**
 * Supabase project URL and anon key. Both are safe to expose: the anon key
 * only does what the row level security policies in supabase/schema.sql allow.
 * Never put the service role key in this project.
 */
export function getSupabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  // NEXT_Publishable_key is the name used in the hosting settings.
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_Publishable_key;
  return url && key ? { url, key } : null;
}
