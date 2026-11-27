-- TRAVEL X: Supabase backend setup
-- Run this entire script in Supabase Dashboard > SQL Editor.
-- Public visitors can submit destinations as PENDING. Only approved rows are public.

create table if not exists public.community_places (
  id bigint primary key,
  name text not null,
  district text not null,
  category text not null,
  duration text not null default '1 day',
  description text not null default '',
  map_query text not null default '',
  image_url text not null default '',
  images jsonb not null default '[]'::jsonb,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.community_places enable row level security;

drop policy if exists "Public can read approved community places" on public.community_places;
create policy "Public can read approved community places"
  on public.community_places for select
  to anon, authenticated
  using (status = 'approved');

drop policy if exists "Visitors can submit pending community places" on public.community_places;
create policy "Visitors can submit pending community places"
  on public.community_places for insert
  to anon, authenticated
  with check (status = 'pending');

-- Public image bucket: public read, anonymous upload only into community/ paths.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('community-photos', 'community-photos', true, 5242880,
        array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view community photos" on storage.objects;
create policy "Public can view community photos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'community-photos');

drop policy if exists "Visitors can upload community photos" on storage.objects;
create policy "Visitors can upload community photos"
  on storage.objects for insert
  to anon, authenticated
  with check (
    bucket_id = 'community-photos'
    and name like 'community/%'
    and (storage.extension(name) in ('jpg','jpeg','png','webp'))
  );

-- Admin approval: use Supabase Dashboard > Table Editor > community_places.
-- Change status from 'pending' to 'approved' to publish a submission.
-- Never put the service_role/secret key in browser JavaScript.
