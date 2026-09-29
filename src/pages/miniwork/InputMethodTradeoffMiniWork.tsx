import { ZoneClassifyMiniWork, type ClassifyCard, type ClassifyZone } from './ZoneClassifyMiniWork';

// ミニワーク3-7「メリット・デメリット整理」
// 修正申請の「理由」欄を自由記述にするか選択式にするかについて、立場（行）×入力方法（列）の表の
// 6つのマスに、メリット・デメリットのカードを当てはめる（原本: docs/ミニワークの集約.md 3-7）。
// 1つのマスに入るカードは1枚だけで、入っているマスに置くと入れ替わる（1-8と同じ）。
const ROW_LABELS = ['作る側', '現場作業員（入力する人）', '経理部（データを使う人）'];
const COLUMN_LABELS = ['自由記述', '選択式'];

const ROW_IDS = ['maker', 'worker', 'accounting'] as const;
const COLUMN_IDS = ['free', 'select'] as const;

// マスのidは「立場-入力方法」（maker-free、maker-selectなど）
const ZONES: ClassifyZone[] = ROW_IDS.flatMap((rowId, row) =>
  COLUMN_IDS.map((columnId, col) => ({
    id: `${rowId}-${columnId}`,
    label: `${ROW_LABELS[row]}×${COLUMN_LABELS[col]}`,
    row,
    col,
  })),
);

const CARDS: ClassifyCard[] = [
  {
    id: 'easy-to-build',
    text: '作りやすい（欄を置くだけ）',
    correctZoneId: 'maker-free',
    explanation: '入力欄を1つ置くだけで済む',
  },
  {
    id: 'hard-to-build',
    text: '手間がかかる（理由の洗い出しが必要）',
    correctZoneId: 'maker-select',
    explanation: 'どんな理由がありえるかを、事前に全部洗い出す必要がある',
  },
  {
    id: 'free-to-write',
    text: '自由に書けて使いやすい',
    correctZoneId: 'worker-free',
    explanation: '自分の状況をそのまま書ける',
  },
  {
    id: 'no-matching-reason',
    text: '当てはまる理由が無いと困ることがある',
    correctZoneId: 'worker-select',
    explanation: '用意された選択肢に自分の状況がないと、入力できない',
  },
  {
    id: 'hard-to-aggregate',
    text: '集計・傾向把握がしづらい',
    correctZoneId: 'accounting-free',
    explanation: '人によって書き方がバラバラで、数えたり比べたりしにくい',
  },
  {
    id: 'easy-to-aggregate',
    text: '集計しやすく、傾向も見えやすい',
    correctZoneId: 'accounting-select',
    explanation: '理由ごとの件数がすぐ分かる',
  },
];

interface InputMethodTradeoffMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function InputMethodTradeoffMiniWork({ itemKey, onComplete }: InputMethodTradeoffMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="メリット・デメリット整理"
      question="カードを、立場と入力方法が合うマスにドラッグしてはめてみよう"
      subject={{ label: '題材', text: '修正申請の「理由」欄を、自由記述にするか、選択式にするか' }}
      zones={ZONES}
      cards={CARDS}
      cardLabel="カード"
      shuffleCards
      zoneLayout="grid"
      grid={{ rowLabels: ROW_LABELS, columnLabels: COLUMN_LABELS, cornerLabel: '立場＼入力方法' }}
      singleItemPerZone
      poolPlacement="side"
      explanation={
        'どちらの入力方法にも、立場によって良いところと困るところがあります。\nたとえば『選択式＋自由に書けるコメント欄』のように組み合わせると、両方の良いところを活かせることもあります'
      }
    />
  );
}
