-- Audit requests submitted from the landing page form.
-- The Next.js server action inserts with the publishable key, i.e. as the `anon` role.
-- RLS lets anon insert consented rows only. Anon has no select, so inserts must use
-- the default minimal return (no `.select()` / `return=representation`).

create table if not exists public.audit_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  website_url text not null,
  business_name text,
  consent boolean not null,
  consent_text text not null,
  source text default 'landing',
  user_agent text,
  constraint audit_requests_consent_given check (consent = true),
  constraint audit_requests_email_length check (char_length(email) <= 254),
  constraint audit_requests_website_url_length check (char_length(website_url) <= 2048),
  constraint audit_requests_business_name_length check (business_name is null or char_length(business_name) <= 200)
);

comment on table public.audit_requests is 'Free AI Visibility Audit requests from the landing page. consent_text stores the exact CASL consent wording shown at submission.';

create index if not exists audit_requests_created_at_idx on public.audit_requests (created_at desc);

alter table public.audit_requests enable row level security;

-- Start from no access for client-facing roles, then grant anon insert only.
revoke all on table public.audit_requests from anon, authenticated;
grant insert on table public.audit_requests to anon;

drop policy if exists "anon can insert consented audit requests" on public.audit_requests;
create policy "anon can insert consented audit requests"
  on public.audit_requests
  for insert
  to anon
  with check (consent = true and length(email) <= 320 and length(website_url) <= 2048);
