-- =========================================================
-- lesson_items: ミニワーク1-7「要望をMust/Should/Could/Won'tに分けてみよう」を追加
-- =========================================================
--
-- 1-5で聞いた4人（営業部長・経理部・現場作業員・社長）の要望を、ドラッグ&ドロップで
-- Must/Should/Could/Won't/制約条件の5枠に振り分けるミニワーク（原本:
-- docs/ミニワークの集約.md 1-7。正解・解説の詳細版はsrc/miniwork-data/requesters.tsの
-- Requester.correctZoneId/zoneExplanationとして持つ）。
--
-- docs/novel_game_spec.mdは1-7を「ドラッグ&ドロップ（分類）」に分類しており、これは
-- lesson_item_typeのenum値'dragdrop'（1-1と同じ値）とそのまま一致する。1-5のときの
-- ような別enum値への回避策は不要（MenuPage.isEpisodeItem()はitem_type='view_only'
-- のみを、課題ティーザーはis_assignment=trueのみを見るため、item_type='dragdrop'は
-- どちらにも影響しない）。
--
-- 振り分けた枠・答え合わせの結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（1-1〜1-6と同じ方針）。
--
-- sort_order=8: ミニワーク1-6（sort_order=7）の直後という位置づけ。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-7',
  '要望をMust/Should/Could/Won''tに分けてみよう',
  'dragdrop',
  false,
  8,
  '{}'::jsonb
);
