-- =========================================================
-- lesson_items: フェーズ①「要件定義思考」の課題行が欠落していたため追加
-- =========================================================
--
-- 20260917140001のコメントで「学習項目4（sort_order=4）と課題（sort_order=9）の間の5」
-- として"課題（9）"の存在を前提にしていたが、実際には課題行自体が一度も
-- 投入されていなかった（フェーズ②〜⑤にはN-kadai行が存在するが①のみ無い）。
-- phases.assignment_title（'実際に要件定義をやってみよう'、仕様書3.1）に合わせて追加する。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 1),
    '1-kadai',
    '実際に要件定義をやってみよう',
    'free_text',
    true,
    9,
    '{}'::jsonb
  );
