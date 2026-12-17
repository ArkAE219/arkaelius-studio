-- ArkAelius Studio PostgreSQL Schema (Supabase)
-- Run this in your Supabase SQL Editor when enabling persistent production storage.

create table if not exists public.enquiries (
  id text primary key,
  name text not null,
  email text not null,
  company text not null default '',
  service_required text not null,
  budget_range text not null,
  description text not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'replied', 'archived')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

create table if not exists public.projects (
  id text primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  tagline text not null,
  description text not null,
  challenge text not null,
  solution text not null,
  architecture text not null,
  deliverables jsonb not null default '[]'::jsonb,
  image text not null,
  tech jsonb not null default '[]'::jsonb,
  live_url text,
  github_url text,
  featured boolean not null default true,
  year text not null default '2026',
  sort_order integer not null default 0
);

create table if not exists public.services (
  id text primary key,
  slug text not null unique,
  title text not null,
  short_label text not null,
  description text not null,
  deliverables jsonb not null default '[]'::jsonb,
  icon_name text not null default 'code',
  featured boolean not null default true,
  sort_order integer not null default 0
);

create table if not exists public.pricing_tiers (
  id text primary key,
  slug text not null unique,
  name text not null,
  tagline text not null,
  price_range text not null,
  timeline text not null,
  description text not null,
  features jsonb not null default '[]'::jsonb,
  highlighted boolean not null default false,
  cta_label text not null,
  sort_order integer not null default 0
);

alter table public.enquiries enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.pricing_tiers enable row level security;
