-- =========================================================
-- lesson_items: ミニワーク2-2「折り紙の指示をだそう！2回目！」を追加
-- =========================================================
--
-- 紙飛行機の折り方の9手順（ダミーなし）を、クリックで1〜9の枠に正しい順番に
-- 並べるミニワーク（原本: docs/ミニワークの集約.md 2-2）。2-1で言葉にするのが
-- 難しかった手順も、細かく分けて順番に並べれば伝わることに気づかせる。
-- 答え合わせで○×と正しい順番を表示し、正誤にかかわらず完了できる。
--
-- docs/novel_game_spec.mdの「選択式（分類・並べ替えを含む）」に該当するため、
-- lesson_item_typeは'choice'（1-2/1-3/1-4と同じ値）とする。
--
-- 手順データはDBのcontentではなくsrc/miniwork-data/paperAirplaneSteps.tsに持つ
-- （2-3のフローチャート化でも再利用するため。1-5〜1-7のREQUESTERSと同じ方針）。
--
-- 並べた順番・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを記録する（2-1と同じ方針）。
--
-- sort_order=8: ミニワーク2-1（sort_order=7）の直後、課題2-kadai（sort_order=9）
-- の手前という位置づけ。ミニワークのitem_typeはMenuPageの話一覧には
-- 表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 2),
  '2-2',
  '折り紙の指示をだそう！2回目！',
  'choice',
  false,
  8,
  '{}'::jsonb
);
