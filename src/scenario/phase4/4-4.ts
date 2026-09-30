import type { Episode } from '../types';

// docs/4.テスト思考.md「課題」見出し内、【お題】より前の会話部分（198〜208行付近）。
// バグ報告の書き方という本編の学習内容のため、独立した話として扱う。
// 実際の課題本文（お題・テスト結果表・想定解答・採点チェックリスト）は含めない。
export const episode4_4: Episode = {
  id: '4-4',
  phase: 4,
  title: 'バグを探して報告してみよう',
  nextAssignment: '4-kadai', // 読み終えたら4章の課題ページへ進む（4-5は課題のあとの話）
  lines: [
    {
      speaker: 'doi',
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '野間、境界値と異常系、狙って見つけられるようになってきたね。\nでも、実はまだ大事なことを教えていない。',
    },
    { speaker: 'noma', text: 'まだあるんっすか！？' },
    {
      speaker: 'doi',
      text: 'バグを見つけただけじゃ、仕事は終わらないんだ。\n見つけたバグを、"誰が読んでも同じように再現できる"形で報告して、初めて開発者が直せる。',
    },
    { speaker: 'noma', text: 'え、\n"バグありました！"って言うだけじゃダメなんすか？' },
    {
      speaker: 'doi',
      text: '開発者からすれば、"どうやったらそのバグが起きるのか"が分からないと、直しようがない。\nだから、報告には3つをセットで書く必要がある。',
    },
    {
      speaker: null,
      text: '再現手順：何を入力したか、何をしたか\n期待する結果：仕様通りならどうなるべきか\n実際の結果：実際には何が起きたか',
    },
    { speaker: 'doi', text: 'じゃあ、これを使って、実際にバグを探してもらおう。' },
  ],
};
