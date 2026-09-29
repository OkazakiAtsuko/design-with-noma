-- =========================================================
-- lesson_items: ミニワーク3-5「3点セットで設計しよう！」を追加
-- =========================================================
--
-- 「出勤打刻」の設計を、画面（5枚）・機能（3枚）・データ（5枚）の3つの枠に、
-- 計13枚のカードをドラッグ&ドロップで仕分けるミニワーク（原本: docs/ミニワークの集約.md 3-5）。
-- システムを設計するときは画面・機能・データの3つをセットで考える必要があることを確認するのが目的。
-- 答え合わせは1-7と同じ方式（○×・正しい枠への移動・全カードの解説表示）で、あわせて全体の
-- 解説を表示する。正誤にかかわらず完了できる。
--
-- データのカードは3-4の「出勤記録棚」の項目を使い、「位置情報」は含めない
-- （次の3-6で、出勤記録棚に位置情報が抜けていたことに気づかせるため）。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（1-7・3-2・3-4と同じ値）とする。
-- カードのデータはDBのcontentではなく、src/miniwork-data/attendanceTables.ts・
-- offlineClockInFeatures.tsとコンポーネントに持つ。
--
-- 振り分けた枠・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（3-1〜3-4と同じ方針）。
--
-- sort_order=11: ミニワーク3-4（sort_order=10）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 3),
  '3-5',
  '3点セットで設計しよう！',
  'dragdrop',
  false,
  11,
  '{}'::jsonb
);
