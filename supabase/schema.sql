-- =====================================================================
-- Merrix Life Sciences - database for the admin panel
--
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- It is safe to run again later (it only creates what is missing and
-- refreshes the security rules and functions).
--
-- Security model: every table has Row Level Security switched on.
--   * The public website can only read published products and categories
--     and can add a contact enquiry.
--   * Everything else needs a signed-in user who is listed in admin_users.
-- =====================================================================

-- ---------- 1. Admin accounts ----------------------------------------
create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- 2. Catalogue ---------------------------------------------
create table if not exists public.categories (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 60),
  name          text not null check (char_length(name) between 1 and 80),
  description   text check (char_length(description) <= 600),
  image_url     text check (char_length(image_url) <= 600),
  image_file_id text check (char_length(image_file_id) <= 64),
  sort_order    int  not null default 0,
  created_at    timestamptz not null default now()
);

create table if not exists public.products (
  id                  uuid primary key default gen_random_uuid(),
  code                text not null unique check (code ~ '^[a-z0-9][a-z0-9-]{1,40}$'),
  name                text not null check (char_length(name) between 1 and 120),
  category_id         uuid references public.categories (id) on delete restrict,
  dosage_form         text check (char_length(dosage_form) <= 120),
  pack_size           text check (char_length(pack_size) <= 120),
  compliance          text check (char_length(compliance) <= 120),
  description         text check (char_length(description) <= 1500),
  price               numeric(12,2) check (price >= 0),
  stock               int  not null default 0 check (stock >= 0),
  low_stock_threshold int  not null default 10 check (low_stock_threshold >= 0),
  status              text not null default 'draft' check (status in ('draft','published','archived')),
  featured            boolean not null default false,
  images              jsonb not null default '[]'::jsonb check (jsonb_typeof(images) = 'array' and jsonb_array_length(images) <= 8),
  sizes               jsonb not null default '[]'::jsonb check (jsonb_typeof(sizes) = 'array' and jsonb_array_length(sizes) <= 12),
  highlights          jsonb not null default '[]'::jsonb check (jsonb_typeof(highlights) = 'array' and jsonb_array_length(highlights) <= 8),
  extra_details       jsonb not null default '[]'::jsonb check (jsonb_typeof(extra_details) = 'array' and jsonb_array_length(extra_details) <= 12),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_status_idx on public.products (status);

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at before update on public.products
  for each row execute function public.set_updated_at();

-- ---------- 3. Orders -------------------------------------------------
create table if not exists public.orders (
  id               uuid primary key default gen_random_uuid(),
  order_no         bigint generated always as identity (start with 1001),
  customer_name    text not null check (char_length(customer_name) between 1 and 120),
  customer_phone   text check (char_length(customer_phone) <= 30),
  customer_email   text check (char_length(customer_email) <= 160),
  shipping_address text check (char_length(shipping_address) <= 500),
  status           text not null default 'pending' check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  payment_status   text not null default 'unpaid' check (payment_status in ('unpaid','partial','paid','refunded')),
  payment_method   text check (char_length(payment_method) <= 40),
  subtotal         numeric(12,2) not null default 0,
  discount         numeric(12,2) not null default 0 check (discount >= 0),
  tax              numeric(12,2) not null default 0 check (tax >= 0),
  total            numeric(12,2) not null default 0,
  notes            text check (char_length(notes) <= 1000),
  created_by       uuid references auth.users (id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at before update on public.orders
  for each row execute function public.set_updated_at();

create table if not exists public.order_items (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references public.orders (id) on delete cascade,
  product_id   uuid references public.products (id) on delete set null,
  product_name text not null,
  product_code text not null,
  unit_price   numeric(12,2) not null check (unit_price >= 0),
  quantity     int not null check (quantity > 0),
  line_total   numeric(12,2) not null
);
create index if not exists order_items_order_idx on public.order_items (order_id);

-- ---------- 4. Contact enquiries -------------------------------------
create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 120),
  email      text not null check (char_length(email) between 3 and 160),
  phone      text check (char_length(phone) <= 30),
  company    text check (char_length(company) <= 120),
  topic      text check (char_length(topic) <= 80),
  message    text not null check (char_length(message) between 1 and 3000),
  status     text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);
create index if not exists enquiries_created_idx on public.enquiries (created_at desc);

-- ---------- 5. Table access + Row Level Security ---------------------
alter table public.categories  enable row level security;
alter table public.products    enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;
alter table public.enquiries   enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products to anon, authenticated;
grant insert on public.enquiries to anon;
grant select, insert, update, delete
  on public.categories, public.products, public.orders, public.order_items, public.enquiries
  to authenticated;
grant select on public.admin_users to authenticated;

-- admin_users: you can only see your own row. Nobody can change it from the
-- website; add admins from the SQL editor (see ADMIN_SETUP.md).
drop policy if exists "read own admin row" on public.admin_users;
create policy "read own admin row" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

-- Public website: read-only catalogue.
drop policy if exists "public reads categories" on public.categories;
create policy "public reads categories" on public.categories
  for select to anon, authenticated using (true);

drop policy if exists "public reads published products" on public.products;
create policy "public reads published products" on public.products
  for select to anon, authenticated using (status = 'published');

-- Public website: a visitor can send an enquiry, nothing more.
drop policy if exists "public sends enquiry" on public.enquiries;
create policy "public sends enquiry" on public.enquiries
  for insert to anon, authenticated with check (status = 'new');

-- Admins can do everything on every table.
do $$
declare t text;
begin
  foreach t in array array['categories','products','orders','order_items','enquiries']
  loop
    execute format('drop policy if exists "admins manage %1$s" on public.%1$s', t);
    execute format(
      'create policy "admins manage %1$s" on public.%1$s for all to authenticated
         using ((select public.is_admin())) with check ((select public.is_admin()))', t);
  end loop;
end $$;

-- ---------- 6. Order functions (stock stays correct) -----------------
-- These run as the signed-in admin, so the policies above still apply.
create or replace function public.create_order(
  p_customer_name    text,
  p_customer_phone   text,
  p_customer_email   text,
  p_shipping_address text,
  p_items            jsonb,
  p_discount         numeric default 0,
  p_tax_percent      numeric default 0,
  p_payment_method   text default null,
  p_payment_status   text default 'unpaid',
  p_notes            text default null
) returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_order_id uuid;
  v_item     jsonb;
  v_prod     public.products%rowtype;
  v_qty      int;
  v_subtotal numeric := 0;
  v_tax      numeric;
begin
  if not public.is_admin() then
    raise exception 'You do not have permission to do that.' using errcode = '42501';
  end if;
  if coalesce(trim(p_customer_name), '') = '' then
    raise exception 'Customer name is required.';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Add at least one product to the order.';
  end if;
  if p_discount < 0 or p_tax_percent < 0 or p_tax_percent > 100 then
    raise exception 'Discount or GST is not valid.';
  end if;

  insert into public.orders (
    customer_name, customer_phone, customer_email, shipping_address,
    payment_method, payment_status, notes, created_by
  ) values (
    trim(p_customer_name), nullif(trim(p_customer_phone), ''), nullif(trim(p_customer_email), ''),
    nullif(trim(p_shipping_address), ''), nullif(trim(p_payment_method), ''),
    p_payment_status, nullif(trim(p_notes), ''), (select auth.uid())
  ) returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_qty := (v_item ->> 'quantity')::int;
    if v_qty is null or v_qty < 1 or v_qty > 100000 then
      raise exception 'Quantity must be between 1 and 100000.';
    end if;

    select * into v_prod from public.products
      where id = (v_item ->> 'product_id')::uuid for update;
    if not found then
      raise exception 'A product in this order no longer exists.';
    end if;
    if v_prod.price is null then
      raise exception 'Set a price for "%" before selling it.', v_prod.name;
    end if;
    if v_prod.stock < v_qty then
      raise exception 'Only % in stock for "%".', v_prod.stock, v_prod.name;
    end if;

    update public.products set stock = stock - v_qty where id = v_prod.id;
    insert into public.order_items (order_id, product_id, product_name, product_code, unit_price, quantity, line_total)
      values (v_order_id, v_prod.id, v_prod.name, v_prod.code, v_prod.price, v_qty, v_prod.price * v_qty);
    v_subtotal := v_subtotal + v_prod.price * v_qty;
  end loop;

  if p_discount > v_subtotal then
    raise exception 'Discount is more than the order amount.';
  end if;
  v_tax := round((v_subtotal - p_discount) * p_tax_percent / 100, 2);

  update public.orders
    set subtotal = v_subtotal, discount = p_discount, tax = v_tax,
        total = v_subtotal - p_discount + v_tax
    where id = v_order_id;

  return v_order_id;
end;
$$;

create or replace function public.set_order_status(p_order_id uuid, p_status text)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_old  text;
  v_item record;
begin
  if not public.is_admin() then
    raise exception 'You do not have permission to do that.' using errcode = '42501';
  end if;
  if p_status not in ('pending','confirmed','shipped','delivered','cancelled') then
    raise exception 'Status is not valid.';
  end if;

  select status into v_old from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'Order not found.';
  end if;
  if v_old = p_status then
    return;
  end if;

  if p_status = 'cancelled' then
    -- Cancelling puts the stock back.
    for v_item in select product_id, quantity from public.order_items
                  where order_id = p_order_id and product_id is not null
    loop
      update public.products set stock = stock + v_item.quantity where id = v_item.product_id;
    end loop;
  elsif v_old = 'cancelled' then
    -- Re-opening a cancelled order takes the stock again.
    for v_item in select product_id, quantity, product_name from public.order_items
                  where order_id = p_order_id and product_id is not null
    loop
      update public.products set stock = stock - v_item.quantity
        where id = v_item.product_id and stock >= v_item.quantity;
      if not found then
        raise exception 'Not enough stock of "%" to re-open this order.', v_item.product_name;
      end if;
    end loop;
  end if;

  update public.orders set status = p_status where id = p_order_id;
end;
$$;

revoke all on function public.create_order(text,text,text,text,jsonb,numeric,numeric,text,text,text) from public, anon;
revoke all on function public.set_order_status(uuid,text) from public, anon;
grant execute on function public.create_order(text,text,text,text,jsonb,numeric,numeric,text,text,text) to authenticated;
grant execute on function public.set_order_status(uuid,text) to authenticated;

-- ---------- 7. Starting data (your current website catalogue) --------
insert into public.categories (slug, name, description, sort_order) values
  ('pharmaceuticals','Pharmaceuticals','Oral medicines such as film-coated tablets and sustained release capsules, including anti-infective and gastro-protective formulations.',1),
  ('injectables','Injectables','Sterile injections and infusions for hospital and critical care, including lyophilised powder for injection and ready-to-use intravenous solutions.',2),
  ('nutraceuticals','Nutraceuticals','Supplements that support everyday health, such as vitamin D3 and K2 softgels and enteric-coated omega-3 softgels.',3),
  ('healthcare','Healthcare Products','Everyday essentials for hospitals and clinics, such as sterile saline and wound care packs and rapid screening kits.',4)
on conflict (slug) do nothing;

insert into public.products (code, name, category_id, dosage_form, pack_size, compliance, description, status)
select v.code, v.name, c.id, v.dosage_form, v.pack_size, v.compliance, v.description, 'published'
from (values
  ('mrx-ph-01','MerriCef-500 Tablets','pharmaceuticals','Film-Coated Oral Tablets','10 x 10 Alu-Alu Blister','IP / BP / WHO-GMP','Broad-spectrum anti-infective oral formulation manufactured under strict moisture-controlled packaging standards.'),
  ('mrx-ph-02','MerriPan-DSR Capsules','pharmaceuticals','Sustained Release Capsules','10 x 10 Strip Pack','WHO-GMP / CDSCO','Dual-release gastro-protective formulation engineered for predictable bioavailability and patient adherence.'),
  ('mrx-in-01','MerriTaz 4.5g Sterile IV','injectables','Lyophilized Powder for Injection','Single Sterile Glass Vial + WFI','WHO-GMP / Sterility Tested','High-purity sterile injectable produced in ISO Class 5 aseptic filling zones with 100% particulate inspection.'),
  ('mrx-in-02','MerriPar-IV Infusion 100ml','injectables','Sterile Intravenous Solution','100 ml Clear Glass Vial','IP / USP Sterility Verified','Ready-to-administer hospital critical-care parenteral solution with endotoxin and stability validation.'),
  ('mrx-nu-01','MerriVit-D3 & K2 Softgels','nutraceuticals','Soft Gelatin Capsules','30 / 60 Count Bottle','FSSAI / ISO 22000','Bioavailable bone and immune support formula backed by standardized assay verification.'),
  ('mrx-nu-02','MerriOmega Triple Strength','nutraceuticals','Enteric-Coated Softgels','60 Capsules HDPE Jar','GMP / Heavy-Metal Screened','Molecularly distilled cardiovascular & cognitive wellness supplement with zero fishy aftertaste.'),
  ('mrx-hc-01','MerriCare Sterile Saline & Wound Care','healthcare','Sterile Topical & Irrigation Pack','100 ml / 500 ml Sterile Pack','ISO 13485 / CDSCO','Clinical-grade hospital hygiene and post-procedural care essentials built for everyday clinical reliability.'),
  ('mrx-hc-02','MerriCheck Rapid Clinical Kits','healthcare','Point-of-Care Diagnostic Pack','25 Tests / Box','CDSCO Approved / CE Marked','High-sensitivity rapid screening kits designed for clinics, diagnostic centers, and hospital triage.')
) as v(code, name, cat, dosage_form, pack_size, compliance, description)
join public.categories c on c.slug = v.cat
on conflict (code) do nothing;
