import type { Episode } from '../types';

// docs/1.要件定義思考.md「質問の技術」全文（48〜130行付近）。
// ★ワークの設問・選択肢自体はミニワーク側のデータ（docs/ミニワークの集約.md）のため含めない。
export const episode1_2: Episode = {
  id: '1-2',
  phase: 1,
  title: '質問をしてみよう',
  lines: [
    {
      speaker: 'doi',
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '改めて、ようこそ。\nここはノマド株式会社でシステム開発を担当している部署だよ。',
    },
    { speaker: 'noma', text: 'よろしくお願いします！' },
    { speaker: 'doi', text: '僕は君の研修を担当する土井だ。\nよろしく。' },
    { speaker: 'noma', text: 'はい！' },
    { speaker: 'doi', text: 'さて、曖昧な言葉を疑うことを覚えたわけだけど、じゃあ次はどうしようか？' },
    { speaker: 'noma', text: 'この資料を真にチョベリグで、イケてて、ナイスにする感じっすよね？' },
    { speaker: 'doi', text: 'うん……合ってるかは分からないけど、まあ、そんな感じだね。' },
    { speaker: 'noma', text: 'でも、俺的にはこれ、チョベリグなんっすよ？どこがダメなんでしょう？' },
    { speaker: 'doi', text: 'そうだな……。\n野間、ここで確認だ。\nその資料をいい感じにしろと言ったのは誰だ？' },
    { speaker: 'noma', text: '土井先輩ですよね？' },
    { speaker: 'doi', text: '僕がいい感じにしろといったんだ。\nじゃあいい感じとは誰にとって、かな？' },
    { speaker: 'noma', text: 'それは土井先輩にとって、ですよね？' },
    { speaker: 'doi', text: 'そう、僕にとってだ。\nじゃあ、どうやったら僕、土井にとってのいい感じを理解できるだろう？' },
    { speaker: 'noma', text: 'うーん……先輩と頭をBluetoothでつなぐ？' },
    { speaker: 'doi', text: 'ははは。\nそれができれば一番だな。\nでも、現実はそれができない。' },
    { speaker: 'doi', text: 'だから、質問という手段をとるんだ。' },
    { speaker: 'doi', text: '質問方法にもいくつか手法がある。けど、一番オーソドックスなのは5W1Hだね。' },
    { speaker: 'noma', text: '5W1H……。' },
    { speaker: 'doi', text: 'ちなみに、なんの略か分かるかな？' },
    { speaker: 'noma', text: '笑う、分かる、詫びる、忘れる、別れる、はて？' },
    { speaker: 'doi', text: 'その心は？' },
    { speaker: 'noma', text: '人生！' },
    {
      speaker: 'doi',
      text: '……5W1HはWhen、Where、Who、What、Why、Howの頭文字だ。\n意味としてはいつ、どこで、誰が、何を、どうして、どのように、となる。\nこれは質問の土台になる部分でこれを埋めることで相手の意図を把握するのが狙いだよ。',
    },
    { speaker: 'noma', text: 'なるほど。' },
    { speaker: 'doi', text: 'じゃあ、この5W1Hを意識してもう一度、僕に質問してみてほしい。' },
    { speaker: 'noma', text: '了解っす！', miniWork: '1-3' },
    { speaker: 'noma', text: 'できた！' },
    {
      speaker: 'doi',
      text: '質問の技術は一朝一夕には身につかないから勉強してみると面白いよ。\nじゃあ、僕の言った"いい感じ"にできそうかな？',
    },
    { speaker: 'noma', text: '任せてくださいよ！' , miniWork: '1-4'},
    { speaker: null, text: 'Noma memo:\n・相手とBluetoothで通信することはできない！　だから質問が必要なようだ。\n・5W1Hを意識して聞くと、重要な情報を聞き洩らさないぞ！\n※質問の技術はひとつじゃないらしい。他にも調べてみよう！' },

  ],
};
