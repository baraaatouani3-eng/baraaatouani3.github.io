-- RUNNER JOURNEY: exécuter dans Supabase > SQL Editor.
-- IMPORTANT: remplace chaque occurrence de ADMIN_EMAIL_HERE par l'email exact du compte admin Supabase.
create extension if not exists pgcrypto;

create table if not exists public.rj_profile (
  id integer primary key check (id = 1),
  total_distance text not null default '',
  race_count text not null default '',
  best_10k text not null default '',
  best_pace text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.rj_profile (id) values (1) on conflict (id) do nothing;

create table if not exists public.rj_races (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null default '',
  distance_km numeric(8,2) not null,
  race_time text not null default '',
  race_date date,
  created_at timestamptz not null default now()
);
create table if not exists public.rj_media (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  media_type text not null check (media_type in ('photo','video')),
  storage_path text not null,
  public_url text not null,
  created_at timestamptz not null default now()
);

alter table public.rj_profile enable row level security;
alter table public.rj_races enable row level security;
alter table public.rj_media enable row level security;

drop policy if exists "RJ public read profile" on public.rj_profile;
create policy "RJ public read profile" on public.rj_profile for select to anon, authenticated using (true);
drop policy if exists "RJ admin manage profile" on public.rj_profile;
create policy "RJ admin manage profile" on public.rj_profile for all to authenticated using ((auth.jwt()->>'email') = 'ADMIN_EMAIL_HERE') with check ((auth.jwt()->>'email') = 'baraaatouani3@gmail.com');

drop policy if exists "RJ public read races" on public.rj_races;
create policy "RJ public read races" on public.rj_races for select to anon, authenticated using (true);
drop policy if exists "RJ admin manage races" on public.rj_races;
create policy "RJ admin manage races" on public.rj_races for all to authenticated using ((auth.jwt()->>'email') = 'baraaatouani3@gmail.com') with check ((auth.jwt()->>'email') = 'baraaatouani3@gmail.com');

drop policy if exists "RJ public read media" on public.rj_media;
create policy "RJ public read media" on public.rj_media for select to anon, authenticated using (true);
drop policy if exists "RJ admin manage media" on public.rj_media;
create policy "RJ admin manage media" on public.rj_media for all to authenticated using ((auth.jwt()->>'email') = 'baraaatouani3@gmail.com') with check ((auth.jwt()->>'email') = 'baraaatouani3@gmail.com');

grant select on public.rj_profile, public.rj_races, public.rj_media to anon, authenticated;
grant insert, update, delete on public.rj_profile, public.rj_races, public.rj_media to authenticated;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('runner-media','runner-media',true,52428800,array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public=true, file_size_limit=52428800;

drop policy if exists "RJ public view media files" on storage.objects;
create policy "RJ public view media files" on storage.objects for select to anon, authenticated using (bucket_id='runner-media');
drop policy if exists "RJ admin upload media files" on storage.objects;
create policy "RJ admin upload media files" on storage.objects for insert to authenticated with check (bucket_id='runner-media' and (auth.jwt()->>'email')='baraaatouani3@gmail.com');
drop policy if exists "RJ admin delete media files" on storage.objects;
create policy "RJ admin delete media files" on storage.objects for delete to authenticated using (bucket_id='runner-media' and (auth.jwt()->>'email')='baraaatouani3@gmail.com');
