-- =========================================================
-- lesson_items: ミニワーク4-2「"動くが正しくない"機能の言語化」を追加
-- =========================================================
--
-- 「残業時間が月45時間を超えたらアラートを出す」と全員一律で判定している残業アラート機能に、
-- 4-1と同じような「動くが正しくない」落とし穴がないかを考えて自由記述するミニワーク
-- （原本: docs/ミニワークの集約.md 4-2）。4-1で学んだ視点を、自分で別の機能に当てはめて
-- 使えるようにするのが目的。明確な正解はなく、内容のチェックも行わない。
-- 落とし穴を自分で探させるため、4-1のような判定結果の一覧表は表示しない。
-- 記入があれば完了でき、完了後に想定解答を「考え方の例」として表示し、「次へ」でゲームに戻る。
--
-- 自由記述のため、lesson_item_typeは'free_text'（3-8・4-1と同じ値）とする。
-- 題材・想定解答のデータはDBのcontentではなくsrc/miniwork-data/overtimeAlertCheck.tsを使う。
--
-- 記入した内容はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（4-1と同じ方針）。
--
-- sort_order=7: ミニワーク4-1（sort_order=6）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 4),
  '4-2',
  '"動くが正しくない"機能の言語化',
  'free_text',
  false,
  7,
  '{}'::jsonb
);
