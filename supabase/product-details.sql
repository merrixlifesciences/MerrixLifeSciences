-- Adds the extra product information shown on the product page:
--   sizes         the pack sizes / variants a product comes in (list of text)
--   highlights    short key points (list of text)
--   extra_details more rows for the Product Details table (list of {label, value})
-- Safe to run more than once.
alter table public.products
  add column if not exists sizes jsonb not null default '[]'::jsonb
    check (jsonb_typeof(sizes) = 'array' and jsonb_array_length(sizes) <= 12),
  add column if not exists highlights jsonb not null default '[]'::jsonb
    check (jsonb_typeof(highlights) = 'array' and jsonb_array_length(highlights) <= 8),
  add column if not exists extra_details jsonb not null default '[]'::jsonb
    check (jsonb_typeof(extra_details) = 'array' and jsonb_array_length(extra_details) <= 12);
