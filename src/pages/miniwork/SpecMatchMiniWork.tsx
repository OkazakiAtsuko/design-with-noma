import { SPEC_FIELDS } from '../../miniwork-data/specFields';
import { ZoneClassifyMiniWork, type ClassifyCard, type ClassifyZone } from './ZoneClassifyMiniWork';

// ミニワーク1-8「仕様書に落とし込もう」
// オフライン打刻の仕様書の内容カードを、表の左列の項目（前提条件〜受け入れ条件）の欄に当てはめる
// （原本: docs/ミニワークの集約.md 1-8）。1つの欄に入るカードは1枚だけで、入っている欄に置くと入れ替わる。
const ZONES: ClassifyZone[] = SPEC_FIELDS.map((field, index) => ({
  id: field.id,
  label: field.label,
  row: index,
  col: 0,
}));

const CARDS: ClassifyCard[] = SPEC_FIELDS.map((field) => ({
  id: field.id,
  text: field.content,
  correctZoneId: field.id,
  explanation: field.guide,
}));

interface SpecMatchMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function SpecMatchMiniWork({ itemKey, onComplete }: SpecMatchMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="仕様書に落とし込もう"
      question="カードを、仕様書のふさわしい欄にドラッグして当てはめてみよう"
      zones={ZONES}
      cards={CARDS}
      cardLabel="内容カード"
      shuffleCards
      zoneLayout="grid"
      grid={{ rowLabels: SPEC_FIELDS.map((field) => field.label), columnLabels: [] }}
      singleItemPerZone
    />
  );
}
