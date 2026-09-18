-- =========================================================
-- lesson_items: 「TOPIC：なんで要件定義って必要？」コラムを独立した話として追加
-- =========================================================
--
-- 20260917130001で学習項目1〜4を話ごとに分割した際、TOPICコラムは学習項目4
-- （'1.4'）の一部として本文に含めていた。メニュー画面の話一覧で独立した1話として
-- 表示・ロック管理したいため、'1.4'とは別の行として切り出す。
-- sort_orderは学習項目4（4）と課題（9）の間の5とする。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1.5',
  'なんで要件定義って必要？',
  'view_only',
  false,
  5,
  '{}'::jsonb
);
