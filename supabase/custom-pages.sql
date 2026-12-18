-- Extra website pages made in the admin panel (title, address, text sections, banner photo),
-- optionally added to the top menu. Safe to run more than once.
create table if not exists public.custom_pages (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 60),
  title          text not null check (char_length(title) between 1 and 120),
  description    text check (char_length(description) <= 300),
  intro          text check (char_length(intro) <= 2000),
  banner_url     text,
  banner_file_id text,
  sections       jsonb not null default '[]'::jsonb
                 check (jsonb_typeof(sections) = 'array' and jsonb_array_length(sections) <= 30),
  status         text not null default 'draft' check (status in ('draft','published')),
  menu           text not null default 'none' check (menu in ('none','about','main')),
  menu_label     text check (char_length(menu_label) <= 40),
  sort_order     int  not null default 0 check (sort_order between 0 and 9999),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists custom_pages_status_idx on public.custom_pages (status);

drop trigger if exists custom_pages_set_updated_at on public.custom_pages;
create trigger custom_pages_set_updated_at before update on public.custom_pages
  for each row execute function public.set_updated_at();

alter table public.custom_pages enable row level security;
grant select on public.custom_pages to anon, authenticated;
grant insert, update, delete on public.custom_pages to authenticated;

-- The public website can only read published pages.
drop policy if exists "public reads published pages" on public.custom_pages;
create policy "public reads published pages" on public.custom_pages
  for select to anon, authenticated using (status = 'published');

-- Admins can do everything.
drop policy if exists "admins manage custom_pages" on public.custom_pages;
create policy "admins manage custom_pages" on public.custom_pages
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
