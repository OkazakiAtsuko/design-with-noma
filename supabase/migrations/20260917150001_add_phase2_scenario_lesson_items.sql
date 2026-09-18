-- =========================================================
-- lesson_items: フェーズ②「論理・フロー思考」の話（学習項目）と課題を追加
-- =========================================================
--
-- フェーズ①（20260917130001, 20260917140001）と同じ方針：
-- シナリオ本編は話ごとにview_only・ドット区切りのitem_key（"2.N"）で登録し、
-- 課題はis_assignment=trueの行として別途登録する。
-- TOPICコラム（無限ループの恐怖／目的語の省略）も、フェーズ①のTOPICと同様に
-- 独立した話として扱う。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 2),
    '2.1',
    '手段を言語化する難しさに気づく',
    'view_only',
    false,
    1,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 2),
    '2.2',
    '順次・分岐をフローチャートで書いてみよう',
    'view_only',
    false,
    2,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 2),
    '2.3',
    '既存業務をフローチャートにしてみよう',
    'view_only',
    false,
    3,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 2),
    '2.4',
    '分岐、ループの大切さを学ぼう',
    'view_only',
    false,
    4,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 2),
    '2.5',
    '無限ループの恐怖',
    'view_only',
    false,
    5,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 2),
    '2.6',
    '目的語の省略',
    'view_only',
    false,
    6,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 2),
    '2-kadai',
    '複雑な業務のフローチャート化',
    'free_text',
    true,
    9,
    '{}'::jsonb
  );
