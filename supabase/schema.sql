create table if not exists public.lessons (
  id text primary key,
  level integer not null check (level between 1 and 30),
  title text not null,
  difficulty text not null,
  arabic_text text not null,
  content jsonb not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.lessons enable row level security;
create policy "public can read published lessons" on public.lessons
  for select using (published = true);
