-- =========================================================
-- lesson_items: ミニワーク3-6「必要なデータを追加してみよう！」を追加
-- =========================================================
--
-- 3-5で見つかった「出勤記録棚に位置情報が抜けていた」問題を、出勤記録棚の表の一番下の
-- 空の行に「位置情報」のカードをドラッグ&ドロップで置いて直すミニワーク
-- （原本: docs/ミニワークの集約.md 3-6）。画面・機能・データを見比べることで、足りない
-- データに気づけることを確認するのが目的。既存の5項目は固定で、置ける場所は空の行1つだけの
-- ため正誤判定はしない。置くと3-5の機能①の文（「位置情報」を強調）とメッセージを表示し、完了できる。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（3-4・3-5と同じ値）とする。
-- 棚と項目の定義はDBのcontentではなくsrc/miniwork-data/attendanceTables.tsを使い、
-- 位置情報も同じ共通データに「3-6で追加した項目」として持つ。
--
-- 置いた内容はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（3-1〜3-5と同じ方針）。
--
-- sort_order=12: ミニワーク3-5（sort_order=11）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 3),
  '3-6',
  '必要なデータを追加してみよう！',
  'dragdrop',
  false,
  12,
  '{}'::jsonb
);
