-- =========================================================
-- lesson_items: フェーズ④「テスト思考」の話（学習項目）と課題を追加
-- =========================================================
--
-- フェーズ①〜③と同じ方針：シナリオ本編は話ごとにview_only・ドット区切りの
-- item_key（"4.N"）で登録し、課題はis_assignment=trueの行として別途登録する。
--
-- フェーズ④は「課題」見出しの中に、実際のお題より前に本編の会話
-- （バグ報告は再現手順・期待する結果・実際の結果の3点セットで書く、という説明）が
-- あるため、これを独立した話（4.4）として切り出している。TOPICコラム（デグレ）も
-- 独立した話（4.5）として扱う。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 4),
    '4.1',
    '「動く」と「正しい」は違うと気づく',
    'view_only',
    false,
    1,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 4),
    '4.2',
    '正常系だけでは足りないと気づく',
    'view_only',
    false,
    2,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 4),
    '4.3',
    '境界値・異常系を洗い出す',
    'view_only',
    false,
    3,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 4),
    '4.4',
    'バグの報告のしかた',
    'view_only',
    false,
    4,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 4),
    '4.5',
    'デグレ',
    'view_only',
    false,
    5,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 4),
    '4-kadai',
    'バグを探して報告してみよう',
    'free_text',
    true,
    9,
    '{}'::jsonb
  );
