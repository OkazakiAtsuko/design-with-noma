-- =========================================================
-- lesson_items: ミニワーク4-4「この値、正常系？境界値？」を追加
-- =========================================================
--
-- テストで使う6つの値が、正常系（基準から離れた普通の値）か境界値（基準のギリギリを狙った値）かを
-- 2択のボタンで選ぶミニワーク（原本: docs/ミニワークの集約.md 4-4）。バグは基準の境目で
-- 起きやすいため、境界値をテストすることが大切だと知るのが目的。
-- 操作・答え合わせは4-3と同じ。答え合わせ後に、遅刻判定の3点セット（8:59・9:00・9:01）を
-- 数直線風の図で表示する。
--
-- 選択式のため、lesson_item_typeは'choice'（3-3・4-3と同じ値）とする。
-- 選択肢・値・解説・図のデータはDBのcontentではなくsrc/miniwork-data/boundaryValueCases.tsを使う。
--
-- 選んだ内容・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（4-3と同じ方針）。
--
-- sort_order=9: ミニワーク4-3（sort_order=8）の直後。課題4-kadaiと同じ値になるが、
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない（3章でも同様に重なっている）。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 4),
  '4-4',
  'この値、正常系？境界値？',
  'choice',
  false,
  9,
  '{}'::jsonb
);
