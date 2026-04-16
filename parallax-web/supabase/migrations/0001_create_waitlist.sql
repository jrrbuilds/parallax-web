-- Parallax waitlist table
-- Run this in Supabase: SQL Editor → New query → paste → Run

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null check (source in ('creator', 'listener')),
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security. With RLS on and no policies, the table is locked
-- by default — nothing can read or write until policies grant access.
alter table public.waitlist enable row level security;

-- Allow anyone (anonymous visitors) to insert into the waitlist.
-- Note: there is intentionally NO select policy. This means no one can read
-- the waitlist from the frontend, even with the publishable key. Only you,
-- through the Supabase dashboard or with the secret key server-side, can
-- read submissions. This is the intended security shape.
create policy "Anyone can join waitlist"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (true);

-- Index on created_at for chronological queries in the dashboard
create index if not exists waitlist_created_at_idx
  on public.waitlist (created_at desc);
