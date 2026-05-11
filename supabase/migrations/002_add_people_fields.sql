alter table public.films
add column if not exists people_directors jsonb not null default '[]',
add column if not exists people_cast jsonb not null default '[]';
