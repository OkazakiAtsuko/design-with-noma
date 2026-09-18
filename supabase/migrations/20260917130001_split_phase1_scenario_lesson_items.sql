-- =========================================================
-- lesson_items: フェーズ①のシナリオ読了トラッキングを「学習項目4つ+課題」ではなく
-- 「話（学習項目）ごと」の粒度に分割する
-- =========================================================
--
-- 20260917120001で追加した item_key '1.1' は、学習項目1〜4をまとめて1本の
-- 読了フラグとして扱っていた。しかしメニュー画面のUI（話ごとの一覧表示、
-- 読んでいない話をロックする）を実装するには、話（学習項目）ごとに独立した
-- 完了ステータスが必要になるため、4つに分割する。
--
-- item_keyはミニワークのitem_key（ハイフン区切り "N-M"）と衝突しないよう、
-- 引き続きドット区切り "N.M" を使う。既存の'1.1'は「話1（曖昧な言葉を疑う訓練）」の
-- 意味に戻し、話2〜4分の行を新規追加する。

update public.lesson_items
set title = '曖昧な言葉を疑う訓練',
    sort_order = 1
where item_key = '1.1';

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values
  (
    (select id from public.phases where phase_number = 1),
    '1.2',
    '質問の技術',
    'view_only',
    false,
    2,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 1),
    '1.3',
    '要件の順位づけ',
    'view_only',
    false,
    3,
    '{}'::jsonb
  ),
  (
    (select id from public.phases where phase_number = 1),
    '1.4',
    '仕様書への落とし込み',
    'view_only',
    false,
    4,
    '{}'::jsonb
  );

-- 旧「学習項目1〜4まとめ」の意味で保存されていたprogress行は、新しい粒度と
-- 噛み合わない（answer_dataの形も変わる）ため、開発中のテストデータとしてクリアする。
delete from public.progress
where lesson_item_id = (select id from public.lesson_items where item_key = '1.1');
