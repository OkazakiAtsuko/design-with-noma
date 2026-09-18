-- =========================================================
-- lesson_items: フェーズ③「設計思考」の話（学習項目）と課題を追加
-- =========================================================
--
-- フェーズ①②と同じ方針：シナリオ本編は話ごとにview_only・ドット区切りの
-- item_key（"3.N"）で登録し、課題はis_assignment=trueの行として別途登録する。
-- TOPICコラム（技術的負債）も独立した話として扱う。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 3),
    '3.1',
    '機能を分解してみよう',
    'view_only',
    false,
    1,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 3),
    '3.2',
    'データの整理棚を作ろう',
    'view_only',
    false,
    2,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 3),
    '3.3',
    '画面、機能、データの設計をしてみよう',
    'view_only',
    false,
    3,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 3),
    '3.4',
    '「作りやすさ」と「使いやすさ」のトレードオフを知ろう',
    'view_only',
    false,
    4,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 3),
    '3.5',
    '技術的負債',
    'view_only',
    false,
    5,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 3),
    '3-kadai',
    '設計書を作成してみよう',
    'free_text',
    true,
    9,
    '{}'::jsonb
  );
