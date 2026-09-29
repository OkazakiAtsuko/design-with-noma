-- =========================================================
-- lesson_items: ミニワーク2-3「紙飛行機の折り方のフローチャートを書いてみよう」を追加
-- =========================================================
--
-- 2-2で並べた紙飛行機の9手順のカードを、端子「開始」「終了」の間に並んだ
-- 9つの空の処理記号へドラッグ&ドロップではめて、フローチャートを組み立てる
-- ミニワーク（原本: docs/ミニワークの集約.md 2-3）。フローチャートの記号
-- （端子・処理）で手順を表せることを知るのが目的。答え合わせは1-7・1-8と同じ
-- 方式（○×を表示し、不正解のカードは正しい記号へ移動して正しい順番を示す）で、
-- 正誤にかかわらず完了できる。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（1-1/1-7/1-8と
-- 同じ値）とする。手順データはDBのcontentではなく
-- src/miniwork-data/paperAirplaneSteps.ts（2-2と共通）を使う。
--
-- はめた位置・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（2-1/2-2と同じ方針）。
--
-- sort_order=10: ミニワーク2-2（sort_order=8）と課題2-kadai（sort_order=9）の
-- 直後（1-8と同じ考え方）。ミニワークのitem_typeはMenuPageの話一覧には
-- 表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 2),
  '2-3',
  '紙飛行機の折り方のフローチャートを書いてみよう',
  'dragdrop',
  false,
  10,
  '{}'::jsonb
);
