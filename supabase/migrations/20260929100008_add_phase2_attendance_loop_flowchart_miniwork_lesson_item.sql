-- =========================================================
-- lesson_items: ミニワーク2-8「ループさせてみよう！」を追加
-- =========================================================
--
-- 2-7で15個並べた「全員分の出勤簿をチェックする」処理を、判断記号を使ったループで
-- 書き直すミニワーク（原本: docs/ミニワークの集約.md 2-8、正解の図:
-- docs/images/minwork-2-8.png）。同じ処理を繰り返す場合は、ループを使えば少ない
-- 記号で表せることに気づかせるのが目的。端子「開始」「終了」と、上へ戻る矢印・
-- 「はい」「いいえ」のラベルはあらかじめ表示し、空の処理記号・判断記号へカード2枚を
-- ドラッグ&ドロップではめる。答え合わせは2-4と同じ方式で、答え合わせ後にループの
-- 動きを再現するアニメーションを再生し、再生後に解説を表示する。正誤にかかわらず完了できる。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（2-3〜2-7と同じ値）とする。
-- 題材データ（人数・文言）はDBのcontentではなくsrc/miniwork-data/attendanceCheck.ts
-- （2-7と共通）を使う。
--
-- はめた位置・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（2-1〜2-7と同じ方針）。
--
-- sort_order=15: ミニワーク2-7（sort_order=14）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 2),
  '2-8',
  'ループさせてみよう！',
  'dragdrop',
  false,
  15,
  '{}'::jsonb
);
