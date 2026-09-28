import type { Episode } from '../types';

// docs/1.要件定義思考.md「曖昧な言葉を疑う訓練」全文（1〜46行付近）。
// ★ワークの設問・選択肢自体はミニワーク側のデータ（docs/ミニワークの集約.md）のため含めない。
export const episode1_1: Episode = {
  id: '1-1',
  phase: 1,
  title: 'ノマド株式会社の野間くんの場合',
  lines: [
    {
      speaker: null,
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '広島県にそびえるビルの中。\nここにノマド株式会社があります。\nノマド株式会社に入ってきた新人モルモット野間は元気いっぱいに先輩モルモットの土井に挨拶します。',
    },
    { speaker: 'noma', text: 'おはようございます！今日から配属になった野間です！' },
    { speaker: 'doi', text: 'おはよう。さっそくだけど、この資料、いい感じにしておいて。' },
    { speaker: 'noma', text: '了解しました！' },
    { speaker: null, text: 'さあ、もらった資料を"いい感じ"にしてみましょう！', miniWork: '1-1' },
    { speaker: 'noma', text: '土井先輩、できました！' },
    { speaker: 'doi', text: '……ちなみに、どういい感じにしたんだい？' },
    { speaker: 'noma', text: 'はい！チョベリグで、イカしてて、ナイスな感じですね！' },
    { speaker: 'doi', text: 'よし、一旦、落ち着こうか。\nまず謝ろう。僕は野間を試すようなことをした。' },
    { speaker: 'noma', text: 'そうなんっすか？' },
    {
      speaker: 'doi',
      text: 'そうなんだよ。\n"いい感じ"っていうのは感覚の話しだろう？\nみんなにとってのいい感じは違うんだ。',
    },
    { speaker: 'doi', text: '僕は野間がそこに気づくか試してみたんだ。' },
    { speaker: 'noma', text: 'そうだったんっすね。' },
    {
      speaker: 'doi',
      text: 'いいかい、野間。曖昧な言葉は非常に注意が必要な言葉なんだよ。\n僕たちの仕事はお客様の困りごとから出発することが多いんだ。\nでも、お客様は必ずしもそれを言語化できるとは限らない。',
    },
    { speaker: 'noma', text: 'ふむふむ……。' },
    { speaker: 'doi', text: 'まずは"いい感じ"とか"使いやすいようにして"とかを疑う訓練をしてみようか。' },
    { speaker: 'noma', text: 'お願いします！' , miniWork: '1-2'},
    { speaker: 'noma', text: 'なるほど。普段の会話にはこんなにも曖昧が潜んでいたんですね。' },
    {
      speaker: 'doi',
      text: '疑い過ぎもよくない、と言いたいが疑わないで曖昧なままシステムを開発してしまうと確実にクレームになってしまうんだ。\nクレームは嫌だろう？',
    },
    { speaker: 'noma', text: '嫌ですよ。' },
    {
      speaker: 'doi',
      text: 'なら曖昧な言葉や状況はできるだけ早めに解決するんだ。\nただ、そのときは相手も忙しい、ということを念頭に置くといい。',
    },
    { speaker: 'noma', text: '了解っす！' },
    { speaker: 'doi', text: 'これが『要件定義』という仕事の入口だ。覚えておくと良いよ。' },
    { speaker: null, text: 'Noma memo:\n・曖昧な言葉は疑ってかかったほうが良さそうだ。\n・疑い過ぎも良くないらしい。\n・解決する際は相手も忙しいことを念頭に置いて解決しよう。' },
  ],
};
