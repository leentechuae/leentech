-- Run this in the Supabase SQL editor (Project > SQL Editor > New query).
-- Creates the jobs/applications tables and locks them down with RLS so that
-- the public site can read active jobs + submit applications, while only an
-- authenticated admin can manage jobs and read applications.

create extension if not exists "pgcrypto";

create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  employment_type text not null check (employment_type in ('full_time', 'part_time')),
  location text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references jobs(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  cover_message text,
  resume_path text not null,
  created_at timestamptz not null default now()
);

alter table jobs enable row level security;
alter table applications enable row level security;

-- RLS policies only take effect on top of standard grants; without these,
-- Postgres rejects the query before policies are even evaluated.
grant select on jobs to anon, authenticated;
grant insert, update, delete on jobs to authenticated;
grant insert on applications to anon, authenticated;
grant select, delete on applications to authenticated;

-- Public can read only active jobs. "authenticated" is included because the
-- admin's own session token is sent on every request (even from the public
-- careers page) when they're logged in elsewhere in the same browser.
create policy "Public can read active jobs"
  on jobs for select
  to anon, authenticated
  using (is_active = true);

-- Only logged-in admin can manage jobs.
create policy "Admin can manage jobs"
  on jobs for all
  to authenticated
  using (true)
  with check (true);

-- Public can submit applications, but not read them back.
create policy "Public can submit applications"
  on applications for insert
  to anon, authenticated
  with check (true);

-- Only logged-in admin can read/manage applications.
create policy "Admin can manage applications"
  on applications for select
  to authenticated
  using (true);

create policy "Admin can delete applications"
  on applications for delete
  to authenticated
  using (true);

-- Storage bucket for resumes: create it from the dashboard
-- (Storage > New bucket > name "resumes", keep it PRIVATE/not public),
-- then run the policies below.

insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;

grant insert on storage.objects to anon, authenticated;
grant select on storage.objects to authenticated;

create policy "Public can upload resumes"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'resumes');

create policy "Admin can read resumes"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'resumes');
