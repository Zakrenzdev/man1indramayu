begin;
create table if not exists public.school_stats (
 id uuid primary key default gen_random_uuid(), label text not null, value text not null,
 description text, sort_order int not null default 0, created_at timestamptz not null default now()
);
create table if not exists public.portfolios (
 id uuid primary key default gen_random_uuid(), title text not null, category text not null,
 level text not null, year int not null, student_or_team text not null, mentor text,
 summary text not null, description text not null, is_featured boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.school_stats add column if not exists is_published boolean not null default false;
alter table public.portfolios add column if not exists is_published boolean not null default false;
alter table public.school_stats enable row level security;
alter table public.portfolios enable row level security;
drop policy if exists "Public can read school_stats" on public.school_stats;
drop policy if exists "Public can read portfolios" on public.portfolios;
drop policy if exists "Published stats are public" on public.school_stats;
drop policy if exists "Published portfolios are public" on public.portfolios;
create policy "Published stats are public" on public.school_stats for select to anon, authenticated using (is_published = true);
create policy "Published portfolios are public" on public.portfolios for select to anon, authenticated using (is_published = true);
revoke insert, update, delete, truncate, references, trigger on public.school_stats, public.portfolios from anon, authenticated;
grant select on public.school_stats, public.portfolios to anon, authenticated;
create index if not exists school_stats_published_sort_idx on public.school_stats (sort_order) where is_published;
create index if not exists portfolios_published_year_idx on public.portfolios (year desc) where is_published;
commit;
-- Tambahkan data yang benar melalui Table Editor. Set is_published=true hanya
-- untuk data yang sudah diverifikasi dan disetujui untuk ditampilkan.
-- Tidak ada data prestasi atau statistik rekaan dalam migration ini.
