import type { Episode } from '../types';

// docs/2.論理・フロー思考.md「既存業務をフローチャートにしてみよう」全文（141〜203行付近）。
// ★ワークの設問・回答例自体はミニワーク側のデータのため含めない。
// 「現場作業員」はキャラクター素材が未用意のため、地の文（speaker: null）でセリフを表現する。
export const episode2_3: Episode = {
  id: '2-3',
  phase: 2,
  title: '今のやり方を知ることから始めよう',
  lines: [
    {
      speaker: null,
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '勤怠管理システムのプロジェクトが少しずつ動き始めたある日のこと。',
    },
    { speaker: 'doi', text: '野間、新しいシステムを作る前に、大事な作業があるんだけど。' },
    { speaker: 'noma', text: '新機能を考える、とかっすか？' },
    { speaker: 'doi', text: 'いや、逆だね。\nまずは"今、みんながどうやって出勤を記録しているか"を知る必要があるんだ。' },
    { speaker: 'noma', text: 'え、今のやり方なんて聞いてどうするんっすか？\nもう新しいシステム作るのに。' },
    {
      speaker: 'doi',
      text: '野間、正直に言うと、前回の勤怠管理システムの仕様、\n現場の"今のやり方"をちゃんと調べずに作ってしまったんだ。',
    },
    { speaker: 'noma', text: 'え、そうだったんっすか？' },
    {
      speaker: 'doi',
      text: '本来は、新しいシステムを作る前に、今のやり方(既存業務)を知っておくべきだったんだけど。\n順番が逆になってしまったんだよ。',
    },
    {
      speaker: 'doi',
      text: '今のやり方を知らずに新しいものを作ると、現場で本当に必要なことを見落とすんだ。\nまずは今の業務を、フローチャートにして"見える化"してみよう。',
    },
    { speaker: 'noma', text: 'なるほど……よし、現場に聞いてきます！' },
    { speaker: null, 
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'genba', position: 'right' },
      ],
      text: '―― 現場' },
    { speaker: 'noma', text: '今ってどうやって出勤の記録してるんっすか？' },
    {
      speaker: 'genba',
      text: 'うちはタイムカードとかじゃなくて、紙の出勤簿に手書きで時刻を書いてるだけっすよ。朝来たら名前の欄に時刻を書いて、帰るときにまた時刻を書くだけ',
    },
    { speaker: 'noma', text: 'シンプルっすね！よし、これでフローチャート描けそうっす。', miniWork: '2-5' },
    { speaker: 'noma', 
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '土井先輩、できましたよ！' },
    { speaker: 'doi', text: 'ふむ……野間、1つ聞いていいかい。\n出勤簿を忘れた日はどうなるんだろう？' },
    { speaker: 'noma', text: 'え……そんなの聞いてないっすよ。' },
    {
      speaker: 'doi',
      text: 'それだ。\nヒアリングした話をそのままフローチャートにしただけだと、\n"起きて当然のはずの例外"が抜け落ちることがよくあるんだ。',
    },
    {
      speaker: 'doi',
      text: 'もう一度聞いてきてくれ。',
    },
    { speaker: null, 
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'genba', position: 'right' },
      ],
      text: '―― 現場（2回目）' },
    { speaker: 'noma', text: 'すみません、出勤簿を忘れた日ってどうしてるんっすか？' },
    {
      speaker: 'genba',
      text: 'あ、そういえば、忘れた日は現場の主任に口頭で報告して、主任が代わりに記入してくれるんすよ',
    },
    { speaker: 'noma', text: 'そんな流れがあったんっすね……。' },
    { speaker: null, 
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: '…\n……\n………' },
    {
      speaker: 'doi',
      text: 'いいか、野間。\n一見シンプルに見える業務ほど、"もし〜だったら？"を聞かないと、隠れた判断が見つからないんだ。\nこれは前にやった『曖昧な言葉を疑う』や『5W1H』と同じ考え方だね。',
    },
    { speaker: 'noma', text: 'なるほど……曖昧さを疑う目は、業務を見るときにも使うんっすね。', miniWork: '2-6' },
    { speaker: 'noma', text: 'できました！\nこれなら、忘れた日のことも分かるっすね。' },
    {
      speaker: 'doi',
      text: 'そう。\nそれに、今回みたいに"聞いたことをそのまま図にしただけでは終わらない"というのも、実務ではよくあることだ。\n何度も聞き直して、抜け漏れのない図に仕上げていくんだ。',
    },
    { speaker: 'noma', text: '一発で完璧なフローチャートなんて描けないってことっすね。' },
    {
      speaker: 'doi',
      text: 'そういうこと。\nこれで現状の業務が見える化できた。\n次はこれを元に、新しいシステムではどう変えるか、を考えていくことになるね。',
    },
    { speaker: null, text: 'Noma memo:\n・新しいシステムを作る前に、まず今のやり方(既存業務)を知ることが大切\n・一見シンプルな業務にも、"もし〜だったら"という隠れた判断(分岐)があることが多い' },
    { speaker: null, text: 'Noma memo:\n・聞いた話をそのまま図にするだけでは終わらない。「例外はないか？」と聞き直すことが大事\n・一度で完成させようとせず、何度もヒアリングして仕上げていくもの' },
  ],
};
