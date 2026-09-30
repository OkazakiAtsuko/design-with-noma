-- =========================================================
-- lesson_items: ミニワーク4-5「これは境界値？異常系？」を追加
-- =========================================================
--
-- テストの6つの状況が、境界値（有効な値のギリギリ）か異常系（そもそも無効な値や想定外の状況）かを
-- 2択のボタンで選ぶミニワーク（原本: docs/ミニワークの集約.md 4-5）。ありえない入力や想定外の
-- 状況も、テストで確かめる必要があることに気づかせるのが目的。
-- 操作・答え合わせは4-3・4-4と同じ。答え合わせ後に、4章で学んだテストの種類
-- （正常系・境界値・異常系）のまとめ図を表示する。
--
-- 選択式のため、lesson_item_typeは'choice'（4-3・4-4と同じ値）とする。
-- 選択肢・状況・解説・まとめ図のデータはDBのcontentではなくsrc/miniwork-data/invalidValueCases.tsを使う。
--
-- 選んだ内容・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（4-3・4-4と同じ方針）。
--
-- sort_order=10: ミニワーク4-4（sort_order=9）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 4),
  '4-5',
  'これは境界値？異常系？',
  'choice',
  false,
  10,
  '{}'::jsonb
);
