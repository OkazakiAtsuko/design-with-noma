-- =========================================================
-- users.is_active（アカウント有効/無効の表示用フラグ）
-- =========================================================
--
-- 実際のログイン可否はSupabase Authのban設定（admin.updateUserByIdのban_duration）で
-- 制御する。このカラムはAdmin向け画面がban状態を一覧・フィルタ表示するためのミラーであり、
-- 実体のban設定と食い違わないよう、通常のクライアント経由（authenticated）での直接更新は
-- 禁止し、service_role（Edge Function経由）または直接SQLからのみ更新可能にする。

alter table public.users
  add column is_active boolean not null default true;

comment on column public.users.is_active is
  'Supabase Authのban状態をミラーする表示用フラグ。実際の有効/無効切替はEdge Function（supabase/functions/admin-users）経由でのみ行う。';

create or replace function public.protect_users_is_active()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.is_active is distinct from old.is_active and auth.uid() is not null then
    new.is_active = old.is_active;
  end if;
  return new;
end;
$$;

create trigger guard_users_is_active
  before update on public.users
  for each row
  execute function public.protect_users_is_active();
