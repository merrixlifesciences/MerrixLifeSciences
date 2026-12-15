-- Website content (text, links, photos, lists) editable from /admin/content.
-- Safe to run more than once. Run it in the Supabase SQL Editor.
--
-- Public visitors may only READ. Only a signed-in admin (row in admin_users,
-- checked by is_admin()) can write. No service-role key is used by the website.

create table if not exists public.site_content (
  key        text primary key check (key ~ '^[a-zA-Z][a-zA-Z0-9]{1,40}$'),
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_content enable row level security;

revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

drop policy if exists "public reads content" on public.site_content;
create policy "public reads content" on public.site_content
  for select to anon, authenticated using (true);

drop policy if exists "admins write content" on public.site_content;
create policy "admins write content" on public.site_content
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
