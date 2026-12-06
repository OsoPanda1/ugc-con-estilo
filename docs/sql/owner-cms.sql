-- Execute manually in the Supabase SQL Editor for the configured project.
-- Do not place service-role keys in client-side code.

create extension if not exists pgcrypto;

create table if not exists public.site_settings (
  id text primary key check (id = 'main'),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.site_media (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 100),
  category text not null default 'Lifestyle',
  media_type text not null check (media_type in ('image','video')),
  media_url text not null check (media_url ~ '^https://'),
  poster_url text check (poster_url is null or poster_url ~ '^https://'),
  description text not null default '',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
alter table public.site_media enable row level security;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings" on public.site_settings for select using (true);
drop policy if exists "Owner can manage site settings" on public.site_settings;
create policy "Owner can manage site settings" on public.site_settings for all
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com')
  with check ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');

drop policy if exists "Public can read published media" on public.site_media;
create policy "Public can read published media" on public.site_media for select using (published = true);
drop policy if exists "Owner can read all media" on public.site_media;
create policy "Owner can read all media" on public.site_media for select
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');
drop policy if exists "Owner can insert media" on public.site_media;
create policy "Owner can insert media" on public.site_media for insert
  with check ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');
drop policy if exists "Owner can update media" on public.site_media;
create policy "Owner can update media" on public.site_media for update
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com')
  with check ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');
drop policy if exists "Owner can delete media" on public.site_media;
create policy "Owner can delete media" on public.site_media for delete
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('valeria-media', 'valeria-media', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read Valeria published media files" on storage.objects;
create policy "Public can read Valeria published media files" on storage.objects for select
  using (bucket_id = 'valeria-media');
drop policy if exists "Owner can upload Valeria media" on storage.objects;
create policy "Owner can upload Valeria media" on storage.objects for insert to authenticated
  with check (bucket_id = 'valeria-media' and (select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');
drop policy if exists "Owner can update Valeria media" on storage.objects;
create policy "Owner can update Valeria media" on storage.objects for update to authenticated
  using (bucket_id = 'valeria-media' and (select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com')
  with check (bucket_id = 'valeria-media' and (select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');
drop policy if exists "Owner can delete Valeria media" on storage.objects;
create policy "Owner can delete Valeria media" on storage.objects for delete to authenticated
  using (bucket_id = 'valeria-media' and (select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');
