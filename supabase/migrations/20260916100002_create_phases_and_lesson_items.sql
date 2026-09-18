-- =========================================================
-- phases（①〜⑤の5フェーズ）
-- =========================================================

create table public.phases (
  id uuid primary key default gen_random_uuid(),
  phase_number smallint not null unique,
  name text not null,
  thinking_skill text,
  description text,
  estimated_days smallint,
  sort_order smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.phases is '①〜⑤の5フェーズ。名称・対応する力・想定日数を保持する（仕様書2.2, 5.3）。';

create trigger set_phases_updated_at
  before update on public.phases
  for each row
  execute function public.set_updated_at();

-- =========================================================
-- lesson_items（各フェーズの学習項目／ミニワーク／課題）
-- =========================================================

create type public.lesson_item_type as enum ('free_text', 'choice', 'dragdrop', 'view_only');

create table public.lesson_items (
  id uuid primary key default gen_random_uuid(),
  phase_id uuid not null references public.phases (id) on delete restrict,
  item_key text not null unique,
  title text not null,
  item_type public.lesson_item_type not null,
  is_assignment boolean not null default false,
  sort_order smallint not null,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.lesson_items is
  '各フェーズの学習項目（ミニワーク／課題）。設問・選択肢・正解データはcontentに保持する（原本: docs/ミニワークの集約.md）。';
comment on column public.lesson_items.item_key is
  '例: "1-2"。ミニワークの集約.mdの番号（フェーズ-通番）に対応させる。';
comment on column public.lesson_items.item_type is
  '4.2記載の4形式（自由記述／選択式／ドラッグ&ドロップ／閲覧のみ）。';
comment on column public.lesson_items.is_assignment is
  '4.3の【課題】に該当する項目かどうか。trueの場合assignmentsテーブルの行と対応させる。';
comment on column public.lesson_items.content is
  '設問文・選択肢・正解・解説などミニワーク固有のデータ。形式ごとに構造が異なるためjsonbで保持する。';

create trigger set_lesson_items_updated_at
  before update on public.lesson_items
  for each row
  execute function public.set_updated_at();

create index lesson_items_phase_id_idx on public.lesson_items (phase_id);
