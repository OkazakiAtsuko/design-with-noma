-- =========================================================
-- progress（ユーザーごとの各lesson_itemの進行状況）
-- =========================================================

create type public.progress_status as enum ('not_started', 'in_progress', 'completed');

create table public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  lesson_item_id uuid not null references public.lesson_items (id) on delete cascade,
  status public.progress_status not null default 'not_started',
  answer_data jsonb,
  started_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_item_id)
);

comment on table public.progress is
  'ユーザーごとの各lesson_itemの進行状況。5.4により認定ステータス（assignments）とは独立した別軸で管理する。';
comment on column public.progress.answer_data is
  '選択式／自由記述ミニワークのユーザー回答（必要な範囲で保持）。';

create trigger set_progress_updated_at
  before update on public.progress
  for each row
  execute function public.set_updated_at();

create index progress_user_id_idx on public.progress (user_id);
create index progress_lesson_item_id_idx on public.progress (lesson_item_id);

-- =========================================================
-- assignments（【課題】の提出・添削・認定の記録）
-- =========================================================

create type public.assignment_review_status as enum ('not_submitted', 'submitted', 'reviewed');
create type public.assignment_certification_status as enum ('not_certified', 'certified');

create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  lesson_item_id uuid not null references public.lesson_items (id) on delete restrict,
  google_doc_url text,
  submitted_at timestamptz,
  review_status public.assignment_review_status not null default 'not_submitted',
  certification_status public.assignment_certification_status not null default 'not_certified',
  certified_at timestamptz,
  certified_by uuid references public.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_item_id)
);

comment on table public.assignments is
  '【課題】の提出記録。採点自体はGoogleドキュメント/Discordで行い、本テーブルは提出・添削・認定の状態のみ保持する（4.3）。';
comment on column public.assignments.google_doc_url is 'Userが作成したGoogleドキュメントのURL（任意記録）。';
comment on column public.assignments.submitted_at is 'Discord経由でAdminに送付した日時。';
comment on column public.assignments.certified_by is '認定を行ったAdminのuser_id。';

create trigger set_assignments_updated_at
  before update on public.assignments
  for each row
  execute function public.set_updated_at();

-- Userが認定関連カラム（certification_status/certified_at/certified_by）を
-- 自分で書き換えられないようにするガード。認定操作はAdminの進捗管理画面からのみ行う想定（4.3）。
-- auth.uid() is not null（= PostgREST経由でログインユーザーとして実行されている）場合のみ制限する。
-- そうしないと、service_role/直接SQL（シード投入・管理用スクリプト等）での認定操作まで
-- 「Admin以外」と誤判定してロールバックしてしまう。
-- INSERT/UPDATE両方をガードする。INSERT時にnew.certification_status等へ直接
-- 'certified'を指定して自己認定するケースも防ぐ必要があるため。
create or replace function public.protect_assignment_certification()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if tg_op = 'INSERT' then
      new.certification_status = 'not_certified';
      new.certified_at = null;
      new.certified_by = null;
    else
      new.certification_status = old.certification_status;
      new.certified_at = old.certified_at;
      new.certified_by = old.certified_by;
    end if;
  end if;
  return new;
end;
$$;

create trigger guard_assignments_certification
  before insert or update on public.assignments
  for each row
  execute function public.protect_assignment_certification();

create index assignments_user_id_idx on public.assignments (user_id);
create index assignments_lesson_item_id_idx on public.assignments (lesson_item_id);

-- =========================================================
-- dragdrop_results（ドラッグ&ドロップ課題の結果）
-- =========================================================

create table public.dragdrop_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  lesson_item_id uuid not null references public.lesson_items (id) on delete cascade,
  attempt_no smallint not null default 1,
  result_data jsonb not null,
  is_correct boolean,
  score numeric,
  submitted_at timestamptz not null default now(),
  unique (user_id, lesson_item_id, attempt_no)
);

comment on table public.dragdrop_results is
  'ドラッグ&ドロップ系ミニワークの結果（必要な範囲で保持、5.3）。';
comment on column public.dragdrop_results.result_data is
  'パーツの並び順／枠への割当など、ミニワークごとに異なる結果構造をjsonbで保持する。';

create index dragdrop_results_user_id_idx on public.dragdrop_results (user_id);
create index dragdrop_results_lesson_item_id_idx on public.dragdrop_results (lesson_item_id);
