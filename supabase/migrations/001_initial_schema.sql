-- Enable required extensions
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES
-- ============================================================
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  phone       text,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- MEMBERSHIP TIERS
-- ============================================================
create table if not exists public.membership_tiers (
  id             uuid primary key default uuid_generate_v4(),
  name           text not null,
  description    text,
  price_cents    integer not null,
  items_per_week integer not null,
  stripe_price_id text,
  active         boolean not null default true
);

alter table public.membership_tiers enable row level security;

create policy "tiers_public_select" on public.membership_tiers
  for select using (active = true);

-- Admin writes handled via service role key (bypasses RLS)

-- ============================================================
-- MEMBERSHIPS
-- ============================================================
create table if not exists public.memberships (
  id                    uuid primary key default uuid_generate_v4(),
  user_id               uuid not null references public.profiles(id) on delete cascade,
  tier_id               uuid not null references public.membership_tiers(id),
  stripe_customer_id    text,
  stripe_subscription_id text,
  status                text not null default 'pending',
  current_period_end    timestamptz,
  pickup_day            text,
  created_at            timestamptz not null default now()
);

alter table public.memberships enable row level security;

create policy "memberships_select_own" on public.memberships
  for select using (auth.uid() = user_id);

create policy "memberships_insert_own" on public.memberships
  for insert with check (auth.uid() = user_id);

create policy "memberships_update_own" on public.memberships
  for update using (auth.uid() = user_id);

-- ============================================================
-- PICKUP WEEKS
-- ============================================================
create table if not exists public.pickup_weeks (
  id              uuid primary key default uuid_generate_v4(),
  week_start_date date not null,
  pickup_date     date not null,
  status          text not null default 'upcoming',
  notes           text
);

alter table public.pickup_weeks enable row level security;

create policy "pickup_weeks_public_select" on public.pickup_weeks
  for select using (true);

-- ============================================================
-- BOX CONTENTS
-- ============================================================
create table if not exists public.box_contents (
  id              uuid primary key default uuid_generate_v4(),
  pickup_week_id  uuid not null references public.pickup_weeks(id) on delete cascade,
  membership_id   uuid not null references public.memberships(id) on delete cascade,
  items           jsonb not null default '[]',
  picked_up       boolean not null default false
);

alter table public.box_contents enable row level security;

create policy "box_contents_select_own" on public.box_contents
  for select using (
    exists (
      select 1 from public.memberships m
      where m.id = box_contents.membership_id and m.user_id = auth.uid()
    )
  );

-- ============================================================
-- BLOG POSTS
-- ============================================================
create table if not exists public.blog_posts (
  id              uuid primary key default uuid_generate_v4(),
  slug            text not null unique,
  title           text not null,
  excerpt         text,
  content_md      text not null default '',
  cover_image_url text,
  author_id       uuid references public.profiles(id) on delete set null,
  published       boolean not null default false,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.blog_posts enable row level security;

create policy "blog_posts_public_select" on public.blog_posts
  for select using (published = true);

-- Auto-update updated_at
create or replace function public.update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger blog_posts_updated_at
  before update on public.blog_posts
  for each row execute procedure public.update_updated_at();

-- ============================================================
-- VENDORS
-- ============================================================
create table if not exists public.vendors (
  id           uuid primary key default uuid_generate_v4(),
  name         text not null,
  slug         text not null unique,
  description  text,
  image_url    text,
  website_url  text,
  social_links jsonb,
  active       boolean not null default true
);

alter table public.vendors enable row level security;

create policy "vendors_public_select" on public.vendors
  for select using (active = true);

-- ============================================================
-- STORAGE: public media bucket
-- (run after creating the bucket in Supabase dashboard)
-- ============================================================
-- insert into storage.buckets (id, name, public) values ('media', 'media', true)
-- on conflict do nothing;
