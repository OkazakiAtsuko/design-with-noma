-- =========================================================
-- lesson_items: ミニワーク5-3「それ、遅れてる？」を追加
-- =========================================================
--
-- チームのメンバーからの5つの進捗報告や状況が、「順調」か「遅れの兆候あり」かを
-- 2択のボタンで選ぶミニワーク（原本: docs/ミニワークの集約.md 5-3）。遅れの兆候は、
-- 報告の言葉だけでなく、かかっている時間や報告の具体性から見抜けることに気づかせるのが目的。
-- 操作・答え合わせは4-3と同じ。判断のヒントは、開いた人だけが見られるようにする（5-2と同じ）。
-- 答え合わせ後に、遅れの兆候が表れるところのまとめを表示する。
--
-- 選択式のため、lesson_item_typeは'choice'（4-3〜5-2と同じ値）とする。
-- 選択肢・状況・解説のデータはDBのcontentではなくsrc/miniwork-data/progressSignCases.tsを使う。
--
-- 選んだ内容・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（4-3と同じ方針）。
--
-- sort_order=8: ミニワーク5-2（sort_order=7）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 5),
  '5-3',
  'それ、遅れてる？',
  'choice',
  false,
  8,
  '{}'::jsonb
);
