create extension if not exists pgcrypto;

create table if not exists public.films (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title jsonb not null,
  original_title text,
  year integer,
  decade text,
  release_date text,
  duration_minutes integer,
  description jsonb,
  editorial_categories text[] not null default '{}',
  sound_type text not null default 'unknown',
  sound_label text,
  sound_needs_verification boolean not null default true,
  wikidata_id text,
  wikidata_url text,
  wikidata_matched boolean not null default false,
  wikipedia_title text,
  wikipedia_urls jsonb,
  wikipedia_extracts jsonb,
  wikipedia_matched boolean not null default false,
  commons_image_url text,
  commons_poster_url text,
  commons_file_page_url text,
  commons_license_label text,
  commons_attribution text,
  commons_matched boolean not null default false,
  ia_item_id text not null,
  ia_file_name text not null,
  ia_source_url text not null,
  ia_embed_url text not null,
  ia_direct_file_url text not null,
  ia_thumbnail_url text,
  ia_format text not null,
  metadata_genres jsonb not null default '[]',
  metadata_languages jsonb not null default '[]',
  metadata_countries jsonb not null default '[]',
  metadata_directors text[] not null default '{}',
  metadata_cast text[] not null default '{}',
  playable boolean not null default true,
  playback_source text not null default 'internet_archive',
  rights_status text not null default 'claimed_public_domain',
  rights_label text,
  rights_source text not null default 'internet_archive',
  rights_note text not null,
  rights_needs_manual_review boolean not null default true,
  has_video boolean not null default true,
  has_wikidata boolean not null default false,
  has_wikipedia_extract boolean not null default false,
  has_image boolean not null default false,
  has_rights_claim boolean not null default true,
  completeness_score integer not null default 0,
  quality_warnings text[] not null default '{}',
  source_links jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists films_slug_idx on public.films (slug);
create index if not exists films_year_idx on public.films (year);
create index if not exists films_decade_idx on public.films (decade);
create index if not exists films_rights_status_idx on public.films (rights_status);
create index if not exists films_sound_type_idx on public.films (sound_type);
create index if not exists films_editorial_categories_idx on public.films using gin (editorial_categories);
create index if not exists films_title_idx on public.films using gin (title);
create index if not exists films_metadata_directors_idx on public.films using gin (metadata_directors);
create index if not exists films_quality_warnings_idx on public.films using gin (quality_warnings);

alter table public.films enable row level security;

drop policy if exists "Allow public read access to films" on public.films;
create policy "Allow public read access to films"
on public.films
for select
to anon, authenticated
using (true);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_films_updated_at on public.films;
create trigger set_films_updated_at
before update on public.films
for each row execute function public.set_updated_at();
