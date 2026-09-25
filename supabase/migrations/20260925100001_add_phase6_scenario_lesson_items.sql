-- =========================================================
-- lesson_items: フェーズ⑥「総合演習」の話（学習項目）を追加
-- =========================================================
--
-- フェーズ①〜⑤と同じ方針：シナリオ本編はview_only・ドット区切りの
-- item_key（"6.1"）で登録する。この最終課題はゲーム内では採点・提出を
-- 行わない（Googleドキュメント等の外部フローで完結する）ため、
-- is_assignment=falseのまま通常の話として扱い、既存の課題ページ
-- （AssignmentPage／assignmentsテーブル）とは連動させない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 6),
    '6.1',
    'ノマドにいるあなたの場合',
    'view_only',
    false,
    1,
    '{}'::jsonb
  );
