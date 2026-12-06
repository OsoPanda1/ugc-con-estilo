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
  media_type text not null check (media_type in ('image','video','audio')),
  media_url text not null check (media_url ~ '^https://'),
  poster_url text check (poster_url is null or poster_url ~ '^https://'),
  description text not null default '',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- CREATE TABLE IF NOT EXISTS does not change constraints on an existing deployment.
-- Recreate this constraint so previously provisioned CMS tables can accept audio too.
alter table public.site_media drop constraint if exists site_media_media_type_check;
alter table public.site_media add constraint site_media_media_type_check check (media_type in ('image','video','audio'));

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
values ('valeria-media', 'valeria-media', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/webm','video/quicktime','audio/mpeg','audio/mp4','audio/aac','audio/wav','audio/ogg','audio/webm'])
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


-- Client/brand feedback: public submissions are always pending moderation.
-- The public website can only read records that the owner explicitly approves.
create table if not exists public.client_feedback (
  id uuid primary key default gen_random_uuid(),
  client_name text not null check (char_length(btrim(client_name)) between 1 and 80),
  brand_name text check (brand_name is null or char_length(brand_name) <= 100),
  role text check (role is null or char_length(role) <= 100),
  comment text not null check (char_length(btrim(comment)) between 20 and 1200),
  rating smallint not null default 5 check (rating between 1 and 5),
  consent_to_publish boolean not null default false check (consent_to_publish = true),
  approved boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint feedback_must_be_moderated check (published = false or approved = true)
);

alter table public.client_feedback enable row level security;

drop policy if exists "Public can read approved client feedback" on public.client_feedback;
create policy "Public can read approved client feedback" on public.client_feedback
  for select to anon, authenticated
  using (approved = true and published = true);

drop policy if exists "Visitors can submit feedback for moderation" on public.client_feedback;
create policy "Visitors can submit feedback for moderation" on public.client_feedback
  for insert to anon, authenticated
  with check (
    consent_to_publish = true
    and approved = false
    and published = false
    and char_length(btrim(client_name)) between 1 and 80
    and char_length(btrim(comment)) between 20 and 1200
    and rating between 1 and 5
  );

drop policy if exists "Owner can read all client feedback" on public.client_feedback;
create policy "Owner can read all client feedback" on public.client_feedback
  for select to authenticated
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');

drop policy if exists "Owner can update client feedback" on public.client_feedback;
create policy "Owner can update client feedback" on public.client_feedback
  for update to authenticated
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com')
  with check ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');

drop policy if exists "Owner can delete client feedback" on public.client_feedback;
create policy "Owner can delete client feedback" on public.client_feedback
  for delete to authenticated
  using ((select auth.jwt() ->> 'email') = 'valeriabtru@gmail.com');

grant select, insert on public.client_feedback to anon, authenticated;
grant update, delete on public.client_feedback to authenticated;
