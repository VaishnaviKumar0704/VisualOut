create extension if not exists "pgcrypto";

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  avatar_url text,
  plan_type text not null default 'free' check (plan_type in ('free', 'premium')),
  subscription_status text not null default 'inactive' check (subscription_status in ('inactive', 'trialing', 'active', 'past_due', 'cancelled')),
  account_status text not null default 'active' check (account_status in ('active', 'suspended')),
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Untitled portfolio',
  description text,
  template_data_json jsonb not null default '{}'::jsonb,
  thumbnail_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.templates is 'Private user-owned template drafts. RLS keeps each template visible only to its owner.';

create table if not exists public.template_versions (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.templates(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  version_number int not null,
  template_data_json jsonb not null,
  created_at timestamptz not null default now(),
  unique(template_id, version_number)
);

create table if not exists public.published_templates (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.templates(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique,
  title text not null,
  template_data_json jsonb not null,
  thumbnail_url text,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.published_templates is 'Public published portfolio snapshots. Private drafts remain in templates.';

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plan_type text not null default 'free' check (plan_type in ('free', 'premium')),
  subscription_status text not null default 'inactive' check (subscription_status in ('inactive', 'trialing', 'active', 'past_due', 'cancelled')),
  provider text,
  provider_customer_id text,
  provider_subscription_id text,
  subscription_start_date timestamptz,
  subscription_end_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.subscriptions is 'Future-ready subscription model for free and premium plans.';

create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'system',
  editor_preferences jsonb not null default '{}'::jsonb,
  notification_preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists templates_owner_idx on public.templates(owner_id);
create index if not exists templates_updated_idx on public.templates(updated_at desc);
create index if not exists template_versions_template_idx on public.template_versions(template_id);
create index if not exists published_templates_owner_idx on public.published_templates(owner_id);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_profiles_touch_updated_at on public.user_profiles;
create trigger user_profiles_touch_updated_at
before update on public.user_profiles
for each row execute function public.touch_updated_at();

drop trigger if exists templates_touch_updated_at on public.templates;
create trigger templates_touch_updated_at
before update on public.templates
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_profiles (id, full_name, email, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.email,
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;

  insert into public.subscriptions (user_id, plan_type, subscription_status)
  values (new.id, 'free', 'inactive')
  on conflict (user_id) do nothing;

  insert into public.user_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.user_profiles enable row level security;
alter table public.templates enable row level security;
alter table public.template_versions enable row level security;
alter table public.published_templates enable row level security;
alter table public.subscriptions enable row level security;
alter table public.user_settings enable row level security;

create policy "profiles read own" on public.user_profiles for select using (id = auth.uid());
create policy "profiles update own" on public.user_profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "templates read own" on public.templates for select using (owner_id = auth.uid());
create policy "templates create own" on public.templates for insert with check (owner_id = auth.uid());
create policy "templates update own" on public.templates for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "templates delete own" on public.templates for delete using (owner_id = auth.uid());

create policy "versions read own" on public.template_versions for select using (owner_id = auth.uid());
create policy "versions create own" on public.template_versions for insert with check (owner_id = auth.uid());

create policy "published read public" on public.published_templates for select using (true);
create policy "published create own" on public.published_templates for insert with check (owner_id = auth.uid());
create policy "published update own" on public.published_templates for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "published delete own" on public.published_templates for delete using (owner_id = auth.uid());

create policy "subscriptions read own" on public.subscriptions for select using (user_id = auth.uid());
create policy "settings read own" on public.user_settings for select using (user_id = auth.uid());
create policy "settings update own" on public.user_settings for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_profiles
    where id = auth.uid() and role = 'admin' and account_status = 'active'
  );
$$;

create or replace function public.admin_platform_stats()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  return jsonb_build_object(
    'users', (select count(*) from public.user_profiles),
    'templates', (select count(*) from public.templates),
    'published_templates', (select count(*) from public.templates where published = true),
    'draft_templates', (select count(*) from public.templates where published = false)
  );
end;
$$;

create or replace function public.admin_search_users(search_text text default '')
returns table (
  id uuid,
  full_name text,
  email text,
  avatar_url text,
  plan_type text,
  account_status text,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  return query
  select up.id, up.full_name, up.email, up.avatar_url, up.plan_type, up.account_status, up.created_at
  from public.user_profiles up
  where lower(coalesce(up.full_name, '')) like '%' || lower(search_text) || '%'
     or lower(up.email) like '%' || lower(search_text) || '%'
  order by up.created_at desc
  limit 100;
end;
$$;

create or replace function public.admin_update_user_status(target_user_id uuid, next_status text)
returns public.user_profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_profile public.user_profiles;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  if next_status not in ('active', 'suspended') then
    raise exception 'Invalid status';
  end if;

  update public.user_profiles
  set account_status = next_status
  where id = target_user_id
  returning * into updated_profile;

  return updated_profile;
end;
$$;

insert into storage.buckets (id, name, public)
values
  ('visualout-assets', 'visualout-assets', false),
  ('visualout-public', 'visualout-public', true)
on conflict (id) do nothing;

create policy "assets read own" on storage.objects for select
using (bucket_id = 'visualout-assets' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "assets upload own" on storage.objects for insert
with check (bucket_id = 'visualout-assets' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "assets update own" on storage.objects for update
using (bucket_id = 'visualout-assets' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "assets delete own" on storage.objects for delete
using (bucket_id = 'visualout-assets' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "public assets read all" on storage.objects for select
using (bucket_id = 'visualout-public');

create policy "public assets upload own folder" on storage.objects for insert
with check (bucket_id = 'visualout-public' and (storage.foldername(name))[1] = auth.uid()::text);
