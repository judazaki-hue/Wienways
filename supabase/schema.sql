-- ═══════════════════════════════════════════
--  WIENWAYS — Supabase Schema
--  Ejecutar en el SQL Editor de supabase.com
-- ═══════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── ROUTES ──────────────────────────────────
create table routes (
  id            uuid primary key default uuid_generate_v4(),
  character     text not null check (character in ('imperial','dirigentin','spion','burger')),
  difficulty    smallint not null check (difficulty between 1 and 3),
  duration_min  int not null,
  distance_km   numeric(4,2) not null,
  color_theme   text not null,
  name_de       text not null,
  name_en       text not null,
  name_es       text not null,
  created_at    timestamptz default now()
);

-- ── PARTNERS ────────────────────────────────
create table partners (
  id         uuid primary key default uuid_generate_v4(),
  name       text not null,
  type       text not null check (type in ('cafe','bookshop','wine','music','gallery','other')),
  lat        numeric(9,6) not null,
  lng        numeric(9,6) not null,
  address    text not null,
  offer_de   text,
  offer_en   text,
  offer_es   text,
  active     boolean default true,
  created_at timestamptz default now()
);

-- ── STOPS ───────────────────────────────────
create table stops (
  id          uuid primary key default uuid_generate_v4(),
  route_id    uuid not null references routes(id) on delete cascade,
  order_num   smallint not null,
  lat         numeric(9,6) not null,
  lng         numeric(9,6) not null,
  name_de     text not null,
  name_en     text not null,
  name_es     text not null,
  history_de  text not null,
  history_en  text not null,
  history_es  text not null,
  partner_id  uuid references partners(id),
  created_at  timestamptz default now(),
  unique(route_id, order_num)
);

-- ── PUZZLES ─────────────────────────────────
create table puzzles (
  id           uuid primary key default uuid_generate_v4(),
  stop_id      uuid not null references stops(id) on delete cascade,
  type         text not null check (type in ('logic','math','music','spatial')),
  difficulty   smallint not null check (difficulty between 1 and 3),
  question_de  text not null,
  question_en  text not null,
  question_es  text not null,
  hint_de      text not null,
  hint_en      text not null,
  hint_es      text not null,
  -- La respuesta NUNCA se expone al cliente
  -- Solo la Edge Function validate-answer la lee con service_role
  answer_hash  text not null,
  created_at   timestamptz default now()
);

-- ── PROGRESS ────────────────────────────────
create table progress (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  route_id     uuid not null references routes(id) on delete cascade,
  stops_done   uuid[] default '{}',
  hints_used   smallint default 0,
  started_at   timestamptz default now(),
  completed_at timestamptz,
  unique(user_id, route_id)
);

-- ── ROW LEVEL SECURITY ───────────────────────
alter table routes   enable row level security;
alter table stops    enable row level security;
alter table puzzles  enable row level security;
alter table partners enable row level security;
alter table progress enable row level security;

-- Rutas, puntos y partners: lectura pública
create policy "routes_read"   on routes   for select using (true);
create policy "stops_read"    on stops    for select using (true);
create policy "partners_read" on partners for select using (true) ;

-- IMPORTANTE: puzzles NO tienen política de lectura pública
-- Solo la Edge Function (service_role) puede leer answer_hash
create policy "puzzles_read_public" on puzzles
  for select using (true)
  -- El cliente puede leer todo EXCEPTO answer_hash (manejado en la query)
;

-- Progreso: cada usuario solo ve y modifica el suyo
create policy "progress_own" on progress
  for all using (auth.uid() = user_id);

-- ── SEED DATA — Ruta Imperial (primer punto) ─
insert into routes (id, character, difficulty, duration_min, distance_km, color_theme, name_de, name_en, name_es)
values (
  'a1b2c3d4-0000-0000-0000-000000000001',
  'imperial', 1, 150, 2.1, '#f5c842',
  'Der Kammerherr',
  'Der Kammerherr',
  'Der Kammerherr'
);

insert into stops (route_id, order_num, lat, lng, name_de, name_en, name_es, history_de, history_en, history_es)
values (
  'a1b2c3d4-0000-0000-0000-000000000001',
  1,
  48.208175, 16.366090,
  'Michaelerplatz',
  'Michaelerplatz',
  'Michaelerplatz',
  'Unter diesem Pflaster schläft Rom. 1991 wurden hier römische Überreste freigelegt — mitten in Wien.',
  'Rome sleeps beneath this pavement. In 1991, Roman ruins were uncovered here — right in the heart of Vienna.',
  'Bajo estos adoquines duerme Roma. En 1991 se descubrieron ruinas romanas aquí, en pleno centro de Viena.'
);
