-- Torres do Eclipse: matchmaking/salas (opcional). Rode no SQL Editor do seu projeto Supabase.
create table if not exists public.torres_rooms(
 code text primary key check (code ~ '^[A-Z2-9]{6}$'),
 host text not null, guest text, seed bigint not null,
 status text not null default 'waiting' check (status in ('waiting','matched','finished')),
 created_at timestamptz not null default now());
alter table public.torres_rooms enable row level security;
create policy "rooms read" on public.torres_rooms for select using (true);
create policy "rooms insert" on public.torres_rooms for insert with check (true);
create policy "rooms update" on public.torres_rooms for update using (true) with check (true);
-- Realtime broadcast usa canais torres-<CODE>; presença indica jogadores na sala.
-- Produção: troque policies abertas por auth + expiração de salas e rate limit.
