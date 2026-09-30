import { ZoneClassifyMiniWork, type ClassifyCard, type ClassifyZone } from './ZoneClassifyMiniWork';

// ミニワーク5-1「これ、含まれていたっけ？」
// 野間の最初の「3日」の見積もりに、各作業が最初から含まれていたか、見落としていたかを仕分ける
// （原本: docs/ミニワークの集約.md 5-1）。「完成後、自分で動作確認する時間」は境界事例のため、
// どちらの枠に入れても正解とし、△（どちらとも言える）を表示する。
type EstimateZoneId = 'included' | 'overlooked';

const ZONES: (ClassifyZone & { id: EstimateZoneId })[] = [
  { id: 'included', label: '最初から含まれていた' },
  { id: 'overlooked', label: '見落としていた' },
];

const CARDS: (ClassifyCard & { correctZoneId: EstimateZoneId })[] = [
  {
    id: 'coding',
    text: '修正申請画面のコーディング',
    correctZoneId: 'included',
    explanation: 'そもそもの見積もり対象そのもの',
  },
  {
    id: 'spec-question',
    text: '主任への仕様確認と、回答を待つ時間',
    correctZoneId: 'overlooked',
    explanation: '"作業"ではなく"待ち"の時間で、見えにくい',
  },
  {
    id: 'boundary-bug-fix',
    text: 'テストで見つかった境界値バグの修正',
    correctZoneId: 'overlooked',
    explanation: '"バグが出ない前提"、つまり正常系だけの見積もりだった',
  },
  {
    id: 'review-rework',
    text: '経理部のレビューで発覚した手戻り',
    correctZoneId: 'overlooked',
    explanation: 'レビューで指摘が出ること自体を想定していなかった',
  },
  {
    id: 'self-check',
    text: '完成後、自分で動作確認する時間',
    correctZoneId: 'included',
    explanation: '意識していれば入っているが、"念のため"程度で軽視されがち',
    ambiguous: { zoneIds: ['included', 'overlooked'], label: 'どちらとも言える' },
  },
];

interface EstimateOverlookClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function EstimateOverlookClassifyMiniWork({ itemKey, onComplete }: EstimateOverlookClassifyMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="これ、含まれていたっけ？"
      question="それぞれの作業は、野間の最初の『3日』の見積もりに含まれていたかな？ カードを枠にドラッグして仕分けてみよう"
      subject={{
        label: '題材',
        text: '野間は修正申請画面の開発を「3日で終わります」と見積もったが、実際には3日では終わらなかった',
      }}
      zones={ZONES}
      cards={CARDS}
      cardLabel="作業カード"
      shuffleCards
      explanation={
        '見落としていたのは、"待ち"や"手戻り"など、手を動かす作業そのものではない時間ばかりでした。見積もりが外れるのは、こうした見えにくい時間を数えていないからです'
      }
    />
  );
}
