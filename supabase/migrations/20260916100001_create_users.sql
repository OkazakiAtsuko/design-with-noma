-- =========================================================
-- 共通ユーティリティ
-- =========================================================

-- updated_at を自動更新する汎用トリガー関数
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =========================================================
-- users（Supabase Authと連携するプロフィールテーブル）
-- =========================================================

create type public.user_role as enum ('admin', 'user');

create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  role public.user_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.users is 'Supabase Authユーザーに対応するプロフィール。roleでAdmin/Userを判定する。';

create trigger set_users_updated_at
  before update on public.users
  for each row
  execute function public.set_updated_at();

-- auth.usersへのサインアップ時に public.users の行を自動生成する
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- RLSポリシーからroleを判定するためのヘルパー関数
-- security definer: usersテーブル自体にRLSをかけた際、ポリシー内でこの関数がusersを
-- 再帰的に参照して無限ループになるのを避けるため、RLSをバイパスして判定する
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Userが自分自身のroleをadminに書き換えることを防止する
-- auth.uid() is not null（= PostgREST経由でログインユーザーとして実行されている）場合のみ制限する。
-- そうしないと、service_role/直接SQL（シード投入・管理用スクリプト等）でのrole設定まで
-- 「Admin以外」と誤判定してロールバックしてしまう。
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_admin() then
    new.role = old.role;
  end if;
  return new;
end;
$$;

create trigger guard_users_role_escalation
  before update on public.users
  for each row
  execute function public.prevent_role_self_escalation();
