-- =========================================================
-- lesson_items: フェーズ①〜⑤の話（view_only, ドット区切りitem_key）のタイトルを更新
-- =========================================================
--
-- メニュー画面に表示される話タイトル（lesson_items.title）を、確定した表記に
-- 差し替える。シナリオ本体（scenario/phaseN/N-M.ts）のEpisode.titleは
-- メニュー表示に使われないため、こちらでは変更しない。

update public.lesson_items set title = 'ノマド株式会社の野間くんの場合' where item_key = '1.1';
update public.lesson_items set title = '質問をしてみよう' where item_key = '1.2';
update public.lesson_items set title = 'みんな言っていることがバラバラだ！' where item_key = '1.3';
update public.lesson_items set title = '仕様書は技術者を動かす重要ドキュメントだ！' where item_key = '1.4';
update public.lesson_items set title = 'なんで要件定義って必要？' where item_key = '1.5';

update public.lesson_items set title = '「伝えたつもり」に気をつけろ' where item_key = '2.1';
update public.lesson_items set title = 'フローチャートとかいう処理の地図' where item_key = '2.2';
update public.lesson_items set title = '今のやり方を知ることから始めよう' where item_key = '2.3';
update public.lesson_items set title = '同じことを100回書きますか？' where item_key = '2.4';
update public.lesson_items set title = '終わらない世界へようこそ' where item_key = '2.5';
update public.lesson_items set title = '「6つ」の、6つって何？' where item_key = '2.6';

update public.lesson_items set title = '1つの機能、実は何個でできてる？' where item_key = '3.1';
update public.lesson_items set title = '情報は、どこに"住まわせる"か' where item_key = '3.2';
update public.lesson_items set title = '3つを、同時に見る' where item_key = '3.3';
update public.lesson_items set title = '正解のない設計判断' where item_key = '3.4';
update public.lesson_items set title = '「あとで直す」の、あとが来ない' where item_key = '3.5';

update public.lesson_items set title = '動いた！……けど、それで合ってる？' where item_key = '4.1';
update public.lesson_items set title = 'それ、ハッピーエンドしか見てないですよね？' where item_key = '4.2';
update public.lesson_items set title = '"ちょうど"を狙って撃て' where item_key = '4.3';
update public.lesson_items set title = 'バグを探して報告してみよう' where item_key = '4.4';
update public.lesson_items set title = '直したはずなのに、増えている' where item_key = '4.5';

update public.lesson_items set title = '「3日で終わります」は、どこから来た数字？' where item_key = '5.1';
update public.lesson_items set title = '「1週間」は、まだ大きすぎる' where item_key = '5.2';
update public.lesson_items set title = '「あと少しです」を、何回聞いた？' where item_key = '5.3';
update public.lesson_items set title = '気づいた瞬間が、一番傷が浅い' where item_key = '5.4';
update public.lesson_items set title = '簡単なWBSを作ってみよう' where item_key = '5.5';
update public.lesson_items set title = '「ついでに」の積み重ね' where item_key = '5.6';
