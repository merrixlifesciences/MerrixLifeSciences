-- Adds a short tagline to each category (e.g. "Brain & Nerve Care"), shown under the name
-- in the product category list. Safe to run more than once.
alter table public.categories
  add column if not exists tagline text check (char_length(tagline) <= 80);
