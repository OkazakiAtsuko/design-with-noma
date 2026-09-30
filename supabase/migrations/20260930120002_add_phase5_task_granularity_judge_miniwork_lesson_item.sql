-- =========================================================
-- lesson_items: ミニワーク5-2「ちょうどいい塩梅の粒度、ふたたび」を追加
-- =========================================================
--
-- 「経理部の残業アラート機能」を作るための6つのタスクが、粗すぎる・ちょうどいい・細かすぎるの
-- どれかを3択のボタンで選ぶミニワーク（原本: docs/ミニワークの集約.md 5-2）。進捗を管理するには、
-- タスクを「ちょうどいい細かさ」に分ける必要があることに気づかせるのが目的。
-- 3-2（機能の粒度）の「ふたたび」として、同じ3分類を使う。
-- 操作・答え合わせは4-3と同じ。判断の目安はヒントとして、開いた人だけが見られるようにする。
-- 答え合わせ後に、3-2と今回をつなぐまとめを表示する。
--
-- 選択式のため、lesson_item_typeは'choice'（4-3〜4-5と同じ値）とする。
-- 選択肢・タスク・解説のデータはDBのcontentではなくsrc/miniwork-data/taskGranularityCases.ts
-- （選択肢はgranularity.ts）を使う。
--
-- 選んだ内容・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（4-3と同じ方針）。
--
-- sort_order=7: ミニワーク5-1（sort_order=6）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 5),
  '5-2',
  'ちょうどいい塩梅の粒度、ふたたび',
  'choice',
  false,
  7,
  '{}'::jsonb
);
