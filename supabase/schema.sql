create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  idempotency_key text unique not null,
  created_at timestamptz default now(),
  customer_name text not null, phone text not null, whatsapp text not null, email text,
  city text not null, area text not null, address text not null, landmark text, instructions text,
  items jsonb not null,               -- price snapshot per line
  order_type text not null check (order_type in ('one_time','subscription','mixed')),
  subtotal_rs int not null, delivery_rs int, total_rs int not null,
  payment_method text not null default 'COD',
  status text not null default 'New' check (status in ('New','Pending Confirmation','Confirmed','Preparing','Dispatched','Delivered','Cancelled')),
  internal_notes text,
  email_status text default 'pending', whatsapp_status text default 'pending', notify_error text,
  is_test boolean default false
);
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text, phone text, email text, subject text, message text);
-- RLS: no public policies. Only the server (service role) reads/writes; browsers get nothing.
alter table orders enable row level security;
alter table enquiries enable row level security;
-- Admin policy (add after creating an admin user; replace the email):
-- create policy admin_all on orders for all to authenticated using (auth.jwt()->>'email' = 'owner@example.com');
