-- =========================================================
-- lesson_items: ミニワーク5-4「報告すべき？」を追加
-- =========================================================
--
-- 作業中に起きた6つの出来事が、「様子見でOK」か「今すぐ伝えるべき」かを
-- 2択のボタンで選ぶミニワーク（原本: docs/ミニワークの集約.md 5-4）。「まずい」と思ったことを
-- 早く伝えるべき場面を見分けられるようにするのが目的。
-- 操作・答え合わせは4-3と同じ。判断のヒントは、開いた人だけが見られるようにする（5-2と同じ）。
-- 答え合わせ後に、今すぐ伝えるべき場面と「迷ったら伝える」ことのまとめを表示する。
--
-- 選択式のため、lesson_item_typeは'choice'（4-3〜5-3と同じ値）とする。
-- 選択肢・出来事・解説のデータはDBのcontentではなくsrc/miniwork-data/reportDecisionCases.tsを使う。
--
-- 選んだ内容・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（4-3と同じ方針）。
--
-- sort_order=9: ミニワーク5-3（sort_order=8）の直後。課題5-kadaiと同じ値になるが、
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない（4-4と同様）。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 5),
  '5-4',
  '報告すべき？',
  'choice',
  false,
  9,
  '{}'::jsonb
);
