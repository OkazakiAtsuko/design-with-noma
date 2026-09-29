-- =========================================================
-- lesson_items: ミニワーク3-2「機能の粒度を判断しよう」を追加
-- =========================================================
--
-- 「写真添付を必須にする」機能を分解したパーツ案8つを、「粗すぎる／ちょうどいい／
-- 細かすぎる」の3つの枠にドラッグ&ドロップで仕分けるミニワーク
-- （原本: docs/ミニワークの集約.md 3-2）。機能を分けるときには「ちょうどいい細かさ」が
-- あることに気づかせるのが目的。1つの枠に複数のカードを入れられ、答え合わせは1-7と
-- 同じ方式（○×・正しい枠への移動・全カードの解説表示）。正誤にかかわらず完了できる。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（1-7と同じ値）とする。
-- パーツ案のデータはDBのcontentではなくコンポーネントに直書きし、3つの枠の定義は
-- src/miniwork-data/granularity.ts（5-2と共通）を使う。
--
-- 振り分けた枠・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（1-7と同じ方針）。
--
-- sort_order=7: ミニワーク3-1（sort_order=6）の直後、課題3-kadai（sort_order=9）の手前。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 3),
  '3-2',
  '機能の粒度を判断しよう',
  'dragdrop',
  false,
  7,
  '{}'::jsonb
);
