-- =========================================================
-- テーブル権限（GRANT）
-- ダッシュボード経由で作成したプロジェクトと異なり、CLIで新規作成したプロジェクトには
-- anon/authenticated/service_roleロールへのデフォルト権限が付与されていないため、
-- 明示的にGRANTする。RLSはあくまで「行」の制御であり、これがないとテーブルへの
-- アクセス自体がpermission deniedになる。
-- service_roleはRLSをバイパスする（BYPASSRLS属性）運用上の管理ロールのため、全操作を許可する。
-- =========================================================

grant select, insert, update on public.users to authenticated;
grant select on public.phases to authenticated;
grant select on public.lesson_items to authenticated;
grant select, insert, update on public.progress to authenticated;
grant select, insert, update on public.assignments to authenticated;
grant select, insert on public.dragdrop_results to authenticated;

grant all on public.users, public.phases, public.lesson_items,
  public.progress, public.assignments, public.dragdrop_results
  to service_role;

-- =========================================================
-- Row Level Security
-- =========================================================

alter table public.users enable row level security;
alter table public.phases enable row level security;
alter table public.lesson_items enable row level security;
alter table public.progress enable row level security;
alter table public.assignments enable row level security;
alter table public.dragdrop_results enable row level security;

-- ---------------------------------------------------------
-- users: 本人 or Adminのみ参照可。roleの直接更新はis_adminのみ許可
--        （更新自体はUserも行えるが、guard_users_role_escalationがroleを保護する）
-- ---------------------------------------------------------

create policy "users_select_own_or_admin"
  on public.users for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

create policy "users_update_own_or_admin"
  on public.users for update
  to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

create policy "users_insert_admin_only"
  on public.users for insert
  to authenticated
  with check (public.is_admin());

-- ---------------------------------------------------------
-- phases / lesson_items: マスタデータ。ログインユーザーは全員参照可、
-- 書き込みはクライアントから行わない想定（マイグレーション/service_roleのみ）
-- ---------------------------------------------------------

create policy "phases_select_authenticated"
  on public.phases for select
  to authenticated
  using (true);

create policy "lesson_items_select_authenticated"
  on public.lesson_items for select
  to authenticated
  using (true);

-- ---------------------------------------------------------
-- progress: Userは自分の行のみ読み書き可、Adminは全User分を閲覧・更新可
-- ---------------------------------------------------------

create policy "progress_select_own_or_admin"
  on public.progress for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy "progress_insert_own"
  on public.progress for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "progress_update_own_or_admin"
  on public.progress for update
  to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------
-- assignments: Userは自分の行のみ読み書き可、Adminは全User分を閲覧・更新可
-- 認定関連カラムはguard_assignments_certificationトリガーによりUser自身の書き換えを無効化する
-- ---------------------------------------------------------

create policy "assignments_select_own_or_admin"
  on public.assignments for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy "assignments_insert_own"
  on public.assignments for insert
  to authenticated
  with check (user_id = auth.uid());

create policy "assignments_update_own_or_admin"
  on public.assignments for update
  to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------
-- dragdrop_results: Userは自分の結果のみ参照・登録可、Adminは全User分を閲覧可
-- ---------------------------------------------------------

create policy "dragdrop_results_select_own_or_admin"
  on public.dragdrop_results for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy "dragdrop_results_insert_own"
  on public.dragdrop_results for insert
  to authenticated
  with check (user_id = auth.uid());
