-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  business_name text,
  logo_url text,
  created_at timestamptz default now()
);

-- Waivers table
create table if not exists waivers (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  slug text unique not null,
  description text,
  fields jsonb default '[]'::jsonb,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Signatures table
create table if not exists signatures (
  id uuid primary key default uuid_generate_v4(),
  waiver_id uuid references waivers(id) on delete cascade not null,
  signer_name text not null,
  signer_email text,
  signer_phone text,
  ip_address text,
  user_agent text,
  signed_at timestamptz default now(),
  signature_data text,
  fields_data jsonb default '{}'::jsonb
);

-- Subscriptions table
create table if not exists subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text default 'free' check (plan in ('free', 'starter', 'growth')),
  status text default 'active',
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security
alter table profiles enable row level security;
alter table waivers enable row level security;
alter table signatures enable row level security;
alter table subscriptions enable row level security;

-- Profiles RLS
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = user_id);

-- Waivers RLS
create policy "Users can view own waivers"
  on waivers for select
  using (auth.uid() = user_id);

create policy "Users can insert own waivers"
  on waivers for insert
  with check (auth.uid() = user_id);

create policy "Users can update own waivers"
  on waivers for update
  using (auth.uid() = user_id);

create policy "Users can delete own waivers"
  on waivers for delete
  using (auth.uid() = user_id);

create policy "Anyone can view active waivers by slug"
  on waivers for select
  using (is_active = true);

-- Signatures RLS
create policy "Anyone can insert signatures"
  on signatures for insert
  with check (true);

create policy "Waiver owners can view signatures"
  on signatures for select
  using (
    exists (
      select 1 from waivers
      where waivers.id = signatures.waiver_id
      and waivers.user_id = auth.uid()
    )
  );

-- Subscriptions RLS
create policy "Users can view own subscription"
  on subscriptions for select
  using (auth.uid() = user_id);

create policy "Users can insert own subscription"
  on subscriptions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own subscription"
  on subscriptions for update
  using (auth.uid() = user_id);

-- Function to create profile + free subscription on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, business_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'business_name', null)
  )
  on conflict (user_id) do nothing;

  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- Trigger for new user
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Indexes
create index if not exists waivers_user_id_idx on waivers(user_id);
create index if not exists waivers_slug_idx on waivers(slug);
create index if not exists signatures_waiver_id_idx on signatures(waiver_id);
create index if not exists subscriptions_user_id_idx on subscriptions(user_id);
create index if not exists subscriptions_stripe_customer_id_idx on subscriptions(stripe_customer_id);
