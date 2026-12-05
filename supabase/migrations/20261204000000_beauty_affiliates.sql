-- نظام التسويق بالعمولة (Affiliate System) — ورشة البيوتي وغيرها
-- عمولة افتراضية 10% تُحسب تلقائياً عند تأكيد الدفع في workshop_orders

create table if not exists public.affiliates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  code text not null unique,
  commission_rate numeric(5, 2) not null default 10.00,
  status text not null default 'active' check (status in ('active', 'paused')),
  visits_count integer not null default 0,
  bank_account_name text,
  bank_name text,
  bank_account_number text,
  created_at timestamptz not null default now()
);

alter table public.affiliates
  add column if not exists bank_account_name text,
  add column if not exists bank_name text,
  add column if not exists bank_account_number text;

create index if not exists affiliates_code_idx on public.affiliates (code);
create index if not exists affiliates_email_idx on public.affiliates (email);
create index if not exists affiliates_phone_idx on public.affiliates (phone);

alter table public.workshop_orders
  add column if not exists affiliate_id uuid references public.affiliates(id) on delete set null,
  add column if not exists affiliate_code text;

create index if not exists workshop_orders_affiliate_id_idx on public.workshop_orders (affiliate_id);

create table if not exists public.affiliate_commissions (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references public.affiliates(id) on delete cascade,
  order_id uuid not null unique references public.workshop_orders(id) on delete cascade,
  workshop_slug text not null,
  order_amount integer not null,
  commission_rate numeric(5, 2) not null default 10.00,
  commission_amount integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'cancelled')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists affiliate_commissions_affiliate_id_idx on public.affiliate_commissions (affiliate_id);
create index if not exists affiliate_commissions_status_idx on public.affiliate_commissions (status);

alter table public.affiliates enable row level security;
alter table public.affiliate_commissions enable row level security;
