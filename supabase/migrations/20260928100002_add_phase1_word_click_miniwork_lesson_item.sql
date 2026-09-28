-- =========================================================
-- lesson_items: ミニワーク1-2「曖昧な言葉クリック」を追加
-- =========================================================
--
-- 選択式（クリック）ミニワーク。5つの文をそれぞれ文節ごとに区切って表示し、
-- 全文節をクリック可能にした状態で「曖昧な言葉」を当てさせる（原本: docs/
-- ミニワークの集約.md 1-2）。文節の区切りはデータ側（content）で持ち、
-- ランタイムでの自動分割は行わない。
--
-- 正解時に見せる「曖昧さの種類」「理由」もcontentに保持する。
-- 誤クリックの履歴・最終的にクリックした文節などの回答内容はDBに保存しない
-- （progress.answer_dataはnullのまま、completedのみ記録する。1-1と同じ方針）。
--
-- sort_order=3: ミニワーク1-1（sort_order=2）の直後という位置づけ。ミニワークの
-- item_typeはMenuPageの話一覧には表示されないため、この値自体が画面表示の
-- 並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-2',
  '曖昧な言葉クリック',
  'choice',
  false,
  3,
  '{
    "questions": [
      {
        "segments": ["新しい", "ロゴ、", "もう少し", "おしゃれに", "して", "ください"],
        "answerIndex": 3,
        "ambiguityType": "感覚・主観系",
        "reason": "人によって\"おしゃれ\"の基準が違う"
      },
      {
        "segments": ["アンケートの", "回答は、", "ある程度", "集まったら", "締め切って", "ください"],
        "answerIndex": 2,
        "ambiguityType": "数量系",
        "reason": "具体的に何件集まればいいのか分からない"
      },
      {
        "segments": ["今回の", "件は、", "関係者", "には", "共有して", "おいて", "ください"],
        "answerIndex": 2,
        "ambiguityType": "範囲系",
        "reason": "誰が\"関係者\"に含まれるのか、人によって解釈が変わる"
      },
      {
        "segments": ["サーバーの", "負荷は、", "定期的に", "チェックして", "ください"],
        "answerIndex": 2,
        "ambiguityType": "頻度・時間系",
        "reason": "毎日なのか毎週なのか、頻度が決まっていない"
      },
      {
        "segments": ["今日中に、", "できるところまで", "進めて", "おいて", "ください"],
        "answerIndex": 1,
        "ambiguityType": "範囲系(達成度)",
        "reason": "どこまで進めれば\"できた\"ことになるのか基準がない"
      }
    ]
  }'::jsonb
);
