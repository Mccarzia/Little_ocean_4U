-- Jalankan di Supabase > SQL Editor.
-- Lalu: Authentication > Providers > Email: matikan "Allow new users to sign up",
-- dan buat DUA user manual (Authentication > Users > Add user) untuk kalian berdua.

create table messages(id uuid primary key default gen_random_uuid(), user_id uuid default auth.uid(), sender text not null, body text not null, fav boolean default false, created_at timestamptz default now());
create table songs(id uuid primary key default gen_random_uuid(), user_id uuid default auth.uid(), title text not null, artist text, url text not null, category text default 'playlist', created_at timestamptz default now());
create table photos(id uuid primary key default gen_random_uuid(), user_id uuid default auth.uid(), path text not null, caption text, taken_on date, created_at timestamptz default now());

alter table messages enable row level security;
alter table songs enable row level security;
alter table photos enable row level security;

create policy "shared messages" on messages for all to authenticated using (true) with check (true);
create policy "shared songs" on songs for all to authenticated using (true) with check (true);
create policy "shared photos" on photos for all to authenticated using (true) with check (true);

insert into storage.buckets(id,name,public) values ('photos','photos',true),('audio','audio',true);
create policy "shared files read" on storage.objects for select using (bucket_id in ('photos','audio'));
create policy "shared files write" on storage.objects for insert to authenticated with check (bucket_id in ('photos','audio'));
create policy "shared files delete" on storage.objects for delete to authenticated using (bucket_id in ('photos','audio'));
