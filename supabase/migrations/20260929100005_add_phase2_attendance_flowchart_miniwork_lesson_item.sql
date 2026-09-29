-- =========================================================
-- lesson_items: ミニワーク2-5「出勤時のフローチャートを書いてみよう」を追加
-- =========================================================
--
-- ストーリーで現場から聞いた出勤管理の業務（出勤簿に出勤時刻を書く → 仕事をする →
-- 出勤簿に退勤時刻を書く）を、端子「開始」「終了」の間に並んだ3つの空の処理記号へ
-- カードをドラッグ&ドロップではめて、フローチャートにするミニワーク
-- （原本: docs/ミニワークの集約.md 2-5）。身近な作業だけでなく、実際の業務も
-- フローチャートで表せることを知るのが目的。操作・答え合わせは2-3と同じで、
-- 答え合わせ後に解説を表示する。正誤にかかわらず完了できる。
--
-- ドラッグ&ドロップ形式のため、lesson_item_typeは'dragdrop'（2-3・2-4と同じ値）とする。
-- 手順データはDBのcontentではなくsrc/miniwork-data/attendanceSteps.ts（2-6と共通）を使う。
--
-- はめた位置・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（2-1〜2-4と同じ方針）。
--
-- sort_order=12: ミニワーク2-4（sort_order=11）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 2),
  '2-5',
  '出勤時のフローチャートを書いてみよう',
  'dragdrop',
  false,
  12,
  '{}'::jsonb
);
