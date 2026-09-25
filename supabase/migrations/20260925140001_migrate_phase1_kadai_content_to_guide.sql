-- =========================================================
-- lesson_items: 1-kadaiのcontentを旧template_doc_urlから新guide形式へ移行
-- =========================================================
--
-- AssignmentPage.tsxが content.guide（lead/steps/buttonLabel/url）と
-- content.brief（お題本文）の汎用フォーマットを読むように変更されたため、
-- 20260925130001で設定したtemplate_doc_urlをguide形式に置き換える。

update public.lesson_items
set content = jsonb_build_object(
  'guide', jsonb_build_object(
    'lead', '下のボタンからテンプレートドキュメントを開き、自分のGoogleドライブにコピーしてから課題に取り組んでください。',
    'steps', jsonb_build_array(
      '下の「テンプレートドキュメントを開く」ボタンを押す',
      'ドキュメントのメニューから「ファイル」→「コピーを作成」を選び、自分のGoogleドライブにコピーする（コピーしないと編集できません）',
      'コピーしたドキュメントで、課題に取り組む',
      '完成したら、そのドキュメントの共有リンクをコピーし、Discordで講師（Admin）に送付する',
      '送付が終わったら、下のリンク欄にそのURLを貼り付けて「送付済みにする」を押す'
    ),
    'buttonLabel', 'テンプレートドキュメントを開く',
    'url', 'https://docs.google.com/document/d/1B0MXrjdSdaaQmEmWj211Bb252ngbI9fpzSCFIWeYhAc/edit?usp=sharing'
  )
)
where item_key = '1-kadai';
