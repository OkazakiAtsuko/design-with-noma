-- =========================================================
-- phases: カリキュラム概要の追加＋5フェーズの実データ投入
-- =========================================================
--
-- summary_points / assignment_title は、メニュー画面の「学習ロードマップ」
-- （これから何を学ぶかの一覧）表示専用の概要情報（novel_game_spec.md 3章準拠）。
-- 個々のミニワーク（lesson_items）とは粒度が異なる「章の見出し」レベルの情報のため
-- 別カラムとして持たせる。assignment_titleはあくまで表示用であり、実際の課題提出・
-- 認定は引き続きlesson_items（is_assignment=true）とassignmentsテーブルで管理する。
-- このマイグレーションではphase2〜5向けのlesson_items行は作成しない
-- （Assignment画面の表示対象が意図せず増えるのを避けるため）。

alter table public.phases
  add column summary_points jsonb,
  add column assignment_title text;

comment on column public.phases.summary_points is
  'メニュー画面の学習ロードマップ表示用。フェーズの学習トピック概要（novel_game_spec.md 3章）。';
comment on column public.phases.assignment_title is
  'メニュー画面のロードマップ表示用の【課題】タイトル（表示専用）。実際の提出・認定管理は引き続きlesson_items/assignmentsで行う。';

insert into public.phases
  (phase_number, name, thinking_skill, estimated_days, sort_order, summary_points, assignment_title)
values
  (1, '要件定義思考', '読み解く力', 10, 1,
    '["「曖昧な言葉」を疑う訓練", "質問の技術（5W1H）", "要件の順位づけ", "仕様書への落とし込み"]'::jsonb,
    '実際に要件定義をやってみよう'),
  (2, '論理・フロー思考', '分解する力', 10, 2,
    '["手段を言語化する難しさに気づく", "順次・分岐をフローチャートで書いてみよう", "既存業務をフローチャートにしてみよう", "分岐、ループの大切さを学ぼう"]'::jsonb,
    '複雑な業務のフローチャート化'),
  (3, '設計思考', '分解する力', 10, 3,
    '["機能を分解してみよう", "データの整理棚を作ろう", "画面、機能、データの設計をしてみよう", "「作りやすさ」と「使いやすさ」のトレードオフを知ろう"]'::jsonb,
    '設計書を作成してみよう'),
  (4, 'テスト思考', '検証する力', 10, 4,
    '["「動く」と「正しい」は違うと気づく", "正常系だけでは足りないと気づく", "境界値・異常系を洗い出す"]'::jsonb,
    'バグを探して報告してみよう'),
  (5, '進捗管理思考', '見積もる力', 5, 5,
    '["見積もりはなぜ外れるのか", "タスクを分解してみよう", "遅れの兆候を見逃さない", "まずい、を早く言う訓練"]'::jsonb,
    '簡単なWBSを作ってみよう');
