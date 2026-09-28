-- =========================================================
-- lesson_items: ミニワーク1-4「資料を整えよう」を追加
-- =========================================================
--
-- 選択式ミニワーク。聞き出した情報（5W1H）を常時表示しながら、資料の
-- 4つのパーツ（見せ方/言葉遣い/範囲/締め切りの扱い）についてA/Bいずれかを
-- 選ばせる（原本: docs/ミニワークの集約.md 1-4）。1-2/1-3の「1問ずつ進む」
-- 形式とは異なり、4パーツを1画面に同時表示する（モックアップ docs/images/
-- minwork-1-4.png のとおり）ため、既存のChoiceMiniWork/WordClickMiniWorkは
-- 流用せず、新規コンポーネント（PartChoiceMiniWork）を用意する。
--
-- 各パーツの正解（選択肢B）を選んだ際、対応する情報（referenceKey）を
-- ハイライト表示し、聞き出した情報が判断材料になっていることを体感させる。
-- 左右の表示順は画面読み込み時にクライアント側でランダムに決定する
-- （contentにはA/Bの意味づけのみを持たせ、表示順序はDBでは固定しない）。
--
-- 不正解時は1-2と同じくロックや回数制限を設けず、再挑戦可能とする。
-- 回答内容（選んだ選択肢・誤答履歴）はDBに保存しない（progress.answer_data
-- はnullのまま、completedのみ記録する。1-1/1-2と同じ方針。1-3の
-- {results}保存とは異なる）。
--
-- sort_order=5: ミニワーク1-3（sort_order=4）の直後という位置づけ。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない（scenario側item_key
-- '1.5'と数値が重複するが、名前空間が異なるため問題ない。1-1/1-2でも
-- 同様の重複が既にある）。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-4',
  '資料を整えよう',
  'choice',
  false,
  5,
  '{
    "referenceInfo": [
      { "key": "Who", "label": "Who", "value": "部長会議で見る人たち" },
      { "key": "What", "label": "What", "value": "先月の営業数値" },
      { "key": "When", "label": "When", "value": "明日の朝礼までに" },
      { "key": "Where", "label": "Where", "value": "社内向け(社外には出さない)" },
      { "key": "Why", "label": "Why", "value": "会議で数字をパッと把握してもらうため" },
      { "key": "How", "label": "How", "value": "細かい表よりグラフ+箇条書き" }
    ],
    "parts": [
      { "label": "見せ方", "optionA": "細かい数字を全部表にする", "optionB": "グラフと要点の箇条書きにする", "correctOption": "B", "referenceKey": "How" },
      { "label": "言葉遣い", "optionA": "丁寧な社外向けの言い回し", "optionB": "社内でいつも使う口語のまま", "correctOption": "B", "referenceKey": "Where" },
      { "label": "範囲", "optionA": "今年の数値を全部まとめる", "optionB": "先月分だけに絞る", "correctOption": "B", "referenceKey": "What" },
      { "label": "締め切りの扱い", "optionA": "特に急がず、後で提出", "optionB": "今日中に仕上げて明日の朝礼に間に合わせる", "correctOption": "B", "referenceKey": "When" }
    ]
  }'::jsonb
);
