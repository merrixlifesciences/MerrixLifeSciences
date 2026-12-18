-- Lets a category be hidden on the website while it has no published products.
-- It shows again by itself as soon as a product is added. Safe to run more than once.
alter table public.categories
  add column if not exists hide_if_empty boolean not null default false;
