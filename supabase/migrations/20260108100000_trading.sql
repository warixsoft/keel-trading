-- Keel: paper book. Not a live exchange.

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  email text,
  role text not null default 'trader' check (role in ('trader', 'staff')),
  created_at timestamptz not null default now()
);

create table public.instruments (
  id uuid primary key default gen_random_uuid(),
  symbol text not null unique,
  name text not null,
  last_cents integer not null
);

create table public.fills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  instrument_id uuid not null references public.instruments (id),
  side text not null check (side in ('buy', 'sell')),
  qty integer not null check (qty > 0),
  price_cents integer not null,
  created_at timestamptz not null default now()
);

create index fills_user_idx on public.fills (user_id);

alter table public.profiles enable row level security;
alter table public.instruments enable row level security;
alter table public.fills enable row level security;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'staff');
$$;

create policy "profiles self or staff" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "profiles self update" on public.profiles for update using (id = auth.uid());
create policy "instruments readable" on public.instruments for select using (true);
create policy "fills self or staff" on public.fills for select using (user_id = auth.uid() or public.is_staff());
create policy "fills insert self" on public.fills for insert with check (user_id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'trader')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.place_fill(
  instrument uuid,
  side text,
  qty integer
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  px integer;
  fid uuid;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  if side not in ('buy', 'sell') then raise exception 'Side must be buy or sell'; end if;
  if qty is null or qty < 1 then raise exception 'Need at least one'; end if;
  select last_cents into px from public.instruments where id = instrument;
  if px is null then raise exception 'Unknown instrument'; end if;
  insert into public.fills (user_id, instrument_id, side, qty, price_cents)
  values (uid, instrument, side, qty, px)
  returning id into fid;
  return fid;
end;
$$;

grant execute on function public.place_fill(uuid, text, integer) to authenticated;
grant execute on function public.is_staff() to authenticated;
