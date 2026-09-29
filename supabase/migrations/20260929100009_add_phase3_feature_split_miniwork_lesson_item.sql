-- =========================================================
-- lesson_items: ミニワーク3-1「機能を書き出そう」を追加
-- =========================================================
--
-- 1-8の仕様書の「期待する動作」（打刻時刻と位置情報を端末内に一時保存し、「オフライン
-- 保存中」と表示。通信が回復したら自動でサーバーに送信）の1文を、3つの機能に分けて
-- 自由記述するミニワーク（原本: docs/ミニワークの集約.md 3-1）。1つの機能に見えるものも
-- 複数の部品に分かれていることに気づかせるのが目的。この後のシナリオで3つに分かれると
-- 解説するため、記入欄は「機能①〜③」の3つに固定する。正解/不正解の概念はなく、内容の
-- チェックも行わない。3つすべての欄に記入があれば完了ボタンが有効になる。
--
-- 自由記述のため、lesson_item_typeは'free_text'（1-6・2-1と同じ値）とする。
-- 対象の1文はDBのcontentではなくsrc/miniwork-data/specFields.ts（1-8と共通）を使う。
--
-- 記入した内容はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（1-6・2-1と同じ方針）。
--
-- sort_order=6: シナリオ3.5（sort_order=5）の直後、課題3-kadai（sort_order=9）の手前。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 3),
  '3-1',
  '機能を書き出そう',
  'free_text',
  false,
  6,
  '{}'::jsonb
);
