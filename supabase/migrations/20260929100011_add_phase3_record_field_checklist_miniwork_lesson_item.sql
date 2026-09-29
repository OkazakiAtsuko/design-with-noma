-- =========================================================
-- lesson_items: ミニワーク3-3「出勤記録の項目を洗い出そう！」を追加
-- =========================================================
--
-- 野間が書き出した「出勤の記録1件分に必要な項目」のメモ（8項目）を見て、本当に必要な
-- ものにチェックを入れるミニワーク（原本: docs/ミニワークの集約.md 3-3）。データとして
-- 記録すべき項目とそうでない項目を見分ける目を養うのが目的。1つ以上チェックを入れると
-- 答え合わせでき、項目ごとに○×・正しいチェック状態・解説を表示する。正誤にかかわらず完了できる。
--
-- 選択式（チェックを入れるかどうかを選ぶ）のため、lesson_item_typeは'choice'（1-2〜1-4と
-- 同じ値）とする。項目データはDBのcontentではなくsrc/miniwork-data/attendanceRecordFields.ts
-- （3-4と共通）を使う。
--
-- チェックした項目・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（3-1・3-2と同じ方針）。
--
-- sort_order=8: ミニワーク3-2（sort_order=7）の直後、課題3-kadai（sort_order=9）の手前。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 3),
  '3-3',
  '出勤記録の項目を洗い出そう！',
  'choice',
  false,
  8,
  '{}'::jsonb
);
