-- =========================================================
-- lesson_items: フェーズ⑤「進捗管理思考」の話（学習項目）と課題を追加
-- =========================================================
--
-- フェーズ①〜④と同じ方針：シナリオ本編は話ごとにview_only・ドット区切りの
-- item_key（"5.N"）で登録し、課題はis_assignment=trueの行として別途登録する。
--
-- フェーズ⑤も④と同様、「課題」見出しの中に、実際のお題より前に本編の会話
-- （後回しにしていた営業部の要望に着手し、WBS課題を出す場面）があるため、
-- これを独立した話（5.5）として切り出している。TOPICコラム（スコープクリープ）も
-- 独立した話（5.6）として扱う。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 5),
    '5.1',
    '見積もりはなぜ外れるのか',
    'view_only',
    false,
    1,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 5),
    '5.2',
    'タスクを分解してみよう',
    'view_only',
    false,
    2,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 5),
    '5.3',
    '遅れの兆候を見逃さない',
    'view_only',
    false,
    3,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 5),
    '5.4',
    'まずい、を早く言う訓練',
    'view_only',
    false,
    4,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 5),
    '5.5',
    '簡単なWBSを作ってみよう',
    'view_only',
    false,
    5,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 5),
    '5.6',
    'スコープクリープ',
    'view_only',
    false,
    6,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 5),
    '5-kadai',
    '簡単なWBSを作ってみよう',
    'free_text',
    true,
    9,
    '{}'::jsonb
  );
