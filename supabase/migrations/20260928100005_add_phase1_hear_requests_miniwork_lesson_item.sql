-- =========================================================
-- lesson_items: ミニワーク1-5「みんなに話を聞いてみよう」を追加
-- =========================================================
--
-- 4人（営業部長・経理部・現場作業員・社長）の人物イラストをクリックすると、
-- その人の要望（セリフ）を画面下のテキストボックスに表示する、閲覧のみの
-- ミニワーク（原本: docs/ミニワークの集約.md 1-5）。正解/不正解の概念は存在せず、
-- 4人全員をクリックし終えると完了ボタンが有効になる（1-1/1-4と同じ、常時表示+
-- 条件付き活性化の完了ボタン方式）。
--
-- docs/novel_game_spec.mdは1-5を「閲覧のみ」形式に分類しているが、DBの
-- item_type='view_only'は既にMenuPage.isEpisodeItem()内で
-- 「!is_assignment && item_type==='view_only'」の条件だけでシナリオ本編の
-- 話一覧に含めるかを判定する特別な意味を持っており、item_keyの命名規則
-- （ドット区切りかハイフン区切りか）は見ていない。そのためitem_type='view_only'
-- をこの行に設定すると、ミニワークが話一覧に誤って表示されてしまう。
-- 新enum値の追加（ALTER TYPE ... ADD VALUE）は、同一トランザクション内で
-- その値を使うINSERTを実行できないPostgreSQLの制約上マイグレーションが
-- 2ファイルに分かれるため見送り、既存の'choice'を流用する（ユーザー確認済み）。
--
-- 4人の要望データ（名前・立ち絵・セリフ）はこのcontentには持たせず、
-- src/miniwork-data/requesters.tsに共通TSデータとして定義する。
-- 1-6・1-7が同じ4人・同じセリフを再利用する予定のため（いずれも今回はスコープ外）。
--
-- 回答内容という概念自体が存在しないため、progress.answer_dataはnullのまま、
-- completedのみを記録する（1-1/1-2/1-4と同じ方針）。
--
-- sort_order=6: ミニワーク1-4（sort_order=5）の直後という位置づけ。
-- ミニワークのitem_typeはMenuPageの話一覧には表示されないため、
-- この値自体が画面表示の並び順に影響することはない。

insert into public.lesson_items
  (phase_id, item_key, title, item_type, is_assignment, sort_order, content)
values (
  (select id from public.phases where phase_number = 1),
  '1-5',
  'みんなに話を聞いてみよう',
  'choice',
  false,
  6,
  '{}'::jsonb
);
