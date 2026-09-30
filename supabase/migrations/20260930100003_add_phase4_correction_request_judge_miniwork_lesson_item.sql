-- =========================================================
-- lesson_items: ミニワーク4-3「これは正常系？イレギュラー？」を追加
-- =========================================================
--
-- 修正申請機能の6つの状況が、正常系（想定どおりの基本ルート）かイレギュラー（それ以外）かを
-- 2択のボタンで選ぶミニワーク（原本: docs/ミニワークの集約.md 4-3）。テストでは基本の流れ
-- （正常系）だけでなく、それ以外の道（イレギュラー）も考える必要があることに気づかせるのが目的。
-- 6問すべて選ぶと答え合わせでき、各問に○×・正しい選択・解説を表示する
-- （6問目の「任意項目のコメント欄が空欄」はひっかけ問題としてラベルを付ける）。
--
-- 選択式のため、lesson_item_typeは'choice'（3-3と同じ値）とする。
-- 選択肢・状況・解説のデータはDBのcontentではなくsrc/miniwork-data/correctionRequestCases.tsを使う。
--
-- 選んだ内容・正誤結果はDBに保存しない。progress.answer_dataはnullのまま、
-- completedのみを「完了」を押した時点で記録する（3-3と同じ方針）。
--
-- sort_order=8: ミニワーク4-2（sort_order=7）の直後。ミニワークのitem_typeは
-- MenuPageの話一覧には表示されないため、この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 4),
  '4-3',
  'これは正常系？イレギュラー？',
  'choice',
  false,
  8,
  '{}'::jsonb
);
