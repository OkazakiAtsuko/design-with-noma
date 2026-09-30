import type { Episode } from '../types';

// docs/5.進捗管理思考.md「課題」見出し内、【課題内容】より前の会話部分（316〜324行付近）。
// 実際の課題本文（お題・想定解答・採点チェックリスト）は含めない。
// 「営業部」はキャラクター素材が未用意のため、地の文（speaker: null）でセリフを表現する。
export const episode5_5: Episode = {
  id: '5-5',
  phase: 5,
  title: '簡単なWBSを作ってみよう',
  nextAssignment: '5-kadai', // 読み終えたら5章の課題ページへ進む（5-6は課題のあとの話）
  lines: [
    {
      speaker: 'doi',
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '野間、経理部と現場作業員のMust機能、一通り形になったね。',
    },
    { speaker: 'noma', text: 'はい！\n長かったっす……。' },
    { speaker: 'doi', text: '実はまだ、手をつけていない要望がある。\n覚えているかな？\n一番最初、要件定義をやったときの。' },
    { speaker: 'noma', text: 'あ……\n営業部の、"スピード重視でサクッと"ってやつっすか？' },
    { speaker: 'doi', text: 'そうだな。\nあのときはShouldだったから後回しにしたが、そろそろ着手しよう。\n改めて営業部に話を聞いてきた。' },
    {
      speaker: null,
      text: '営業部「外回りが多いので、アプリを開いて何ステップも操作するのが面倒なんです。\nホーム画面からワンタップで打刻できるようにしてほしいです」',
    },
    { speaker: 'doi', text: 'この機能について、簡単なWBSを、自分の力で作ってみてくれ。' },
  ],
};
