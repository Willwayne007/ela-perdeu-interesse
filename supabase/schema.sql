create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  anonymous_id text,
  stripe_customer_id text,
  stripe_subscription_id text,
  status text not null default 'inactive',
  plan text not null default 'free',
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  anonymous_id text,
  platform text not null,
  plan text not null default 'free',
  conversation_preview text,
  result jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists analyses_anonymous_id_idx on public.analyses(anonymous_id);
create index if not exists analyses_user_id_idx on public.analyses(user_id);
create index if not exists subscriptions_anonymous_id_idx on public.subscriptions(anonymous_id);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.analyses enable row level security;

create policy "profiles can read own row"
  on public.profiles for select
  using (auth.uid() = id);

create policy "users can read own analyses"
  on public.analyses for select
  using (auth.uid() = user_id);

create policy "users can read own subscriptions"
  on public.subscriptions for select
  using (auth.uid() = user_id);
