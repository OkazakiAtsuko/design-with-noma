-- =========================================================
-- lesson_items: フェーズ①課題（1-kadai）にテンプレートドキュメントURLを設定
-- =========================================================
--
-- AssignmentPage.tsxはlesson_items.contentの template_doc_url を読み、
-- 存在する場合のみ「テンプレートドキュメントを開く」案内ブロックを表示する。

update public.lesson_items
set content = jsonb_build_object(
  'template_doc_url',
  'https://docs.google.com/document/d/1B0MXrjdSdaaQmEmWj211Bb252ngbI9fpzSCFIWeYhAc/edit?usp=sharing'
)
where item_key = '1-kadai';
