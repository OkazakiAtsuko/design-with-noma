-- =========================================================
-- lesson_items: ミニワーク2-7「全員分を確認するのって……」を追加
-- =========================================================
--
-- 「主任が全員分（15人）の出勤簿をチェックする」を、これまで習った記号（端子・処理）
-- だけでフローチャートにするミニワーク（原本: docs/ミニワークの集約.md 2-7）。
-- 同じ処理を何度も書く大変さを体感させ、次の2-8でループの便利さに気づかせるのが目的。
-- 山札から「1人目をチェックする」から順に1枚ずつ出るカードを、次の空の処理記号にだけ
-- ドラッグ&ドロップで置いていく（順番のパズルにはしない）。15枚置き終えるとメッセージを
-- 表示し、完了できる。正誤判定はしない。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（2-3〜2-6と同じ値）とする。
-- 題材データ（人数・文言）はDBのcontentではなくsrc/miniwork-data/attendanceCheck.ts
-- （2-8と共通）を使う。
--
-- 置いた内容はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（2-1〜2-6と同じ方針）。
--
-- sort_order=14: ミニワーク2-6（sort_order=13）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 2),
  '2-7',
  '全員分を確認するのって……',
  'dragdrop',
  false,
  14,
  '{}'::jsonb
);
