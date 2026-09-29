-- =========================================================
-- lesson_items: ミニワーク1-8「仕様書に落とし込もう」を追加
-- =========================================================
--
-- 1-7でMustとした「オフライン打刻」の要望を、仕様書の5項目（前提条件／トリガー／
-- 期待する動作／例外・エラーの動作／受け入れ条件）に当てはめるドラッグ&ドロップの
-- ミニワーク（原本: docs/ミニワークの集約.md 1-8）。表の項目データ・解説は
-- 1-8専用のためlesson_items.contentには入れず、
-- src/pages/miniwork/SpecMatchMiniWork.tsx内に直接持つ（1-7のZONES同様の方針）。
--
-- docs/novel_game_spec.mdは1-8を「ドラッグ&ドロップ（当てはめ）」に分類しており、
-- これはlesson_item_typeのenum値'dragdrop'（1-1/1-7と同じ値）とそのまま一致する。
-- 同表の説明文にある「【課題】相当」は難易度の目安を示す注記であり、4.3の
-- 【課題】提出フロー（assignments/Googleドキュメント/Discord/Admin認定）を
-- 使う指示ではない。本ミニワークは1-1〜1-7と同じ自己完結型のインタラクティブ
-- ミニワークとして扱い、is_assignment=falseとする。
--
-- 振り分けた枠・答え合わせの結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（1-1〜1-7と同じ方針）。
--
-- sort_order=10: ミニワーク1-7（sort_order=8）と課題1-kadai（sort_order=9）の直後。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-8',
  '仕様書に落とし込もう',
  'dragdrop',
  false,
  10,
  '{}'::jsonb
);
