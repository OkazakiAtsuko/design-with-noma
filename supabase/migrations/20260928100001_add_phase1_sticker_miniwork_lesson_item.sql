-- =========================================================
-- lesson_items: ミニワーク1-1「資料をいい感じにしよう」（野間シールを貼る）を追加
-- =========================================================
--
-- 自由配置型のドラッグ&ドロップ・ミニワーク。正解は存在せず、あいまいな指示
-- （「いい感じに」）のあいまいさそのものを体感させることが目的。
-- 貼り付け位置・使用したシールの種類はDBに保存しない（progress.answer_dataは
-- nullのまま、completedのみ記録する）ため、contentは空でよい。
-- dragdrop_resultsは詳細な結果（result_data）を必須で保持するテーブルであり、
-- このミニワークの要件（配置データを保存しない）とは合わないため使用しない。
--
-- sort_order=2: 学習項目1〜4のシナリオ行（item_key='1.1', sort_order=1）の直後、
-- TOPICコラム（item_key='1.5', sort_order=5）より前という位置づけ。ミニワークの
-- item_type（'choice'/'dragdrop'等）はMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-1',
  '資料をいい感じにしよう',
  'dragdrop',
  false,
  2,
  '{}'::jsonb
);
