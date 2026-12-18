-- Lets one product be listed in more than one category.
--   category_id          the main category (unchanged, still required in the admin form)
--   extra_category_ids   other categories the product also appears under on /products
-- Run this once in the Supabase SQL editor BEFORE using the new admin field.
-- Safe to run more than once.
alter table public.products
  add column if not exists extra_category_ids uuid[] not null default '{}'
    check (cardinality(extra_category_ids) <= 8);
