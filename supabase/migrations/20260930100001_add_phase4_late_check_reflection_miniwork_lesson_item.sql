-- =========================================================
-- lesson_items: ミニワーク4-1「"正しくない"の言語化」を追加
-- =========================================================
--
-- 「出勤時刻が9:00より後なら遅刻」と全員一律で判定している遅刻判定機能について、
-- エラーなく動いているのに"正しくない"と言えるのはなぜかを自由記述するミニワーク
-- （原本: docs/ミニワークの集約.md 4-1）。「プログラムが動く」ことと「結果が正しい」ことは
-- 別物だと気づかせるのが目的。正解/不正解の概念はなく、内容のチェックも行わない。
-- 記入があれば完了でき、完了後に想定解答を「考え方の例」として表示し、判定結果の一覧表の
-- Cさん（時差出勤）の行を強調する。「次へ」でゲームに戻る。
--
-- 自由記述のため、lesson_item_typeは'free_text'（1-6・2-1・3-1・3-8と同じ値）とする。
-- 判定結果の一覧表・想定解答のデータはDBのcontentではなくsrc/miniwork-data/lateCheck.tsを使う。
--
-- 記入した内容はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（3-8と同じ方針）。
--
-- sort_order=6: シナリオ4.5（sort_order=5）の直後、課題4-kadai（sort_order=9）の手前。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 4),
  '4-1',
  '"正しくない"の言語化',
  'free_text',
  false,
  6,
  '{}'::jsonb
);
