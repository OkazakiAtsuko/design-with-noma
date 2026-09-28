-- =========================================================
-- lesson_items: ミニワーク1-6「パラダイスな仕様書を作成しよう」を追加
-- =========================================================
--
-- 1-5で聞いた4人（営業部長・経理部・現場作業員・社長）の要望をもとに、
-- 機能名／内容の2列テーブルへ自由記述で仕様書を書くミニワーク（原本:
-- docs/ミニワークの集約.md 1-6）。正解/不正解の概念はなく、内容のチェックも
-- 行わない。どこか1マスでも記入があれば完了ボタンが有効になる
-- （全項目達成=ANDではなく、1件でもあれば可=ORの完了条件。1-1のシール1個以上と
-- 同じ条件の形を、テーブルのセルに適用したもの）。
--
-- docs/novel_game_spec.mdは1-6を「自由記述」に分類しており、これは
-- lesson_item_typeのenum値'free_text'とそのまま一致する。1-5のときと異なり、
-- ここではMenuPage.isEpisodeItem()（!is_assignment && item_type==='view_only'
-- のみを見る）の対象外であり、AssignmentPage/MenuPageの課題ティーザーも
-- item_typeではなくis_assignment=trueのみで対象行を絞り込んでいる
-- （既存の唯一のfree_text行'1-kadai'はis_assignment=trueの正式な課題）。
-- そのため本行をis_assignment=falseのままitem_type='free_text'にしても、
-- 話一覧・課題関連画面のいずれにも影響しない。1-5のような回避策
-- （別enum値の流用）は不要。
--
-- 指示文・記入例のプレースホルダー文言はDBのcontentではなくコンポーネントに
-- 直書きする（1-1/1-5と同じ方針）。参考情報として表示する4人の要望データも、
-- 新規に持たずsrc/miniwork-data/requesters.tsのREQUESTERSをそのまま再利用する。
--
-- 記入した機能名・内容はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（1-1/1-2/1-4/1-5と同じ方針）。
--
-- sort_order=7: ミニワーク1-5（sort_order=6）の直後という位置づけ。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-6',
  'パラダイスな仕様書を作成しよう',
  'free_text',
  false,
  7,
  '{}'::jsonb
);
