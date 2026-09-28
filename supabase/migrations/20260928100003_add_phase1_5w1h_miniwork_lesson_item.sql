-- =========================================================
-- lesson_items: ミニワーク1-3「5W1Hを選択しよう」を追加
-- =========================================================
--
-- 選択式ミニワーク。各質問が5W1Hのうちどれに該当するかを選択する
-- （原本: docs/ミニワークの集約.md 1-3）。既存のChoiceMiniWork
-- （src/pages/miniwork/ChoiceMiniWork.tsx）がそのまま利用でき、
-- content.choices / content.questions を読み込む形式は既に実装済み。
-- このミニワークはitem_key='1-3'のlesson_items行が存在しなかった
-- （マイグレーション未投入の既知のギャップ）ため、ここで正式に追加する。
--
-- 進捗は既存のChoiceMiniWorkの挙動どおりprogress.answer_dataに
-- {results: boolean[]}を保存する（1-1/1-2とは異なり、この項目は
-- 既存実装の挙動をそのまま踏襲する）。
--
-- sort_order=4: ミニワーク1-2（sort_order=3）の直後という位置づけ。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-3',
  '5W1Hを選択しよう',
  'choice',
  false,
  4,
  '{
    "choices": ["When", "Where", "Who", "What", "Why", "How"],
    "questions": [
      { "text": "これは、いつまでに必要ですか？", "answer": "When" },
      { "text": "この資料は、最終的に誰が見るものですか？", "answer": "Who" },
      { "text": "この資料は、何のために使うんですか？", "answer": "Why" },
      { "text": "具体的に、どの部分を直せばいいですか？", "answer": "What" },
      { "text": "箇条書きにするとか、図を入れるとか、どんな形に仕上げればいいですか？", "answer": "How" },
      { "text": "これは、社内向けですか？社外向けですか？", "answer": "Where" }
    ]
  }'::jsonb
);
