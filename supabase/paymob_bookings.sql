-- ============================================================================
-- Tripit Paymob Bookings Table — Run this in Supabase SQL Editor -> New Query
-- ============================================================================

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  trip_id text not null,
  trip_title text not null,
  student_name text not null,
  email text not null,
  phone text not null,
  school text not null,
  students_count integer not null default 1 check (students_count >= 1),
  payment_option text not null check (payment_option in ('full', 'deposit')),
  unit_price_egp integer not null check (unit_price_egp >= 0),
  amount_egp integer not null check (amount_egp >= 0),
  currency text not null default 'EGP',
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'cancelled')),
  paymob_intention_id text,
  paymob_order_id text,
  paymob_transaction_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

alter table public.bookings enable row level security;

-- Allow website backend to create and update bookings (HMAC verified in Next.js API)
drop policy if exists "Allow booking inserts" on public.bookings;
create policy "Allow booking inserts"
  on public.bookings for insert
  with check (true);

drop policy if exists "Allow booking updates" on public.bookings;
create policy "Allow booking updates"
  on public.bookings for update
  using (true)
  with check (true);

drop policy if exists "Allow booking reads" on public.bookings;
create policy "Allow booking reads"
  on public.bookings for select
  using (true);

-- Authenticated Admins in tripit-admin can also delete bookings
drop policy if exists "Admins can delete bookings" on public.bookings;
create policy "Admins can delete bookings"
  on public.bookings for delete
  to authenticated
  using (true);
