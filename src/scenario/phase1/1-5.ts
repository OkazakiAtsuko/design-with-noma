import type { Episode } from '../types';

// docs/1.要件定義思考.md「TOPIC：なんで要件定義って必要？」コラム全文（265〜291行付近）。
// 学習項目1〜4の番号付き項目ではない寄り道コラムだが、独立した1話として扱う。
export const episode1_5: Episode = {
  id: '1-5',
  phase: 1,
  title: 'なんで要件定義って必要？',
  lines: [
    {
      speaker: 'noma',
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '先輩、質問いいですか？',
    },
    { speaker: 'doi', text: 'なんだい？' },
    {
      speaker: 'noma',
      text: 'なんで要件定義って必要なんでしょう？お客様が『これ作って！』って言っているんだから、作ればいいじゃないですか。',
    },
    { speaker: 'doi', text: 'ふむ……じゃあ、野間、頭の中で家を建ててみてくれ。' },
    { speaker: 'noma', text: 'いいっすよ……はい、できました！' },
    { speaker: 'doi', text: 'どんな家だ？' },
    { speaker: 'noma', text: '赤い屋根で、煙突ついてて、2階建てで、野原のどまんなかにある感じですかね。' },
    { speaker: 'doi', text: 'おいおい、僕はそんな家、建ててなんて言ってないぞ。' },
    { speaker: 'noma', text: 'え？でも頭の中で家を建てろって言ったじゃないですか。' },
    {
      speaker: 'doi',
      text: '家といったら屋根は青色だし、暖炉はメンテナンスが面倒だからいらないし、老後を考えたら絶対平屋がいいし、野原のどまんなかって、お前どんな田舎に建てたんだい……？',
    },
    { speaker: 'noma', text: 'えー、そんなの聞いていないっすよ！' },
    { speaker: 'doi', text: '……っと、こうなるのを防ぐために要件定義を行うんだよ。' },
    { speaker: 'noma', text: 'なるほどなあ……じゃあ、今から先輩に要件定義してもいいですか？' },
    { speaker: 'doi', text: 'ん？' },
    { speaker: 'noma', text: 'ずばり、今日の昼食の気分は？' },
    { speaker: 'doi', text: 'え？わ、和食、とか？' },
    { speaker: 'noma', text: '和食とは具体的に、どの料理ですか？' },
    { speaker: 'doi', text: '焼き魚？' },
    { speaker: 'noma', text: 'じゃあ、あそこ行きましょう！駅前の定食屋！さあ、ランチタイムです！' },
    { speaker: null, text: '要件定義ってなんだか大切そうだぞ？' },
    { speaker: null, text: '先輩の気分は焼き魚らしい。' },
  ],
};
