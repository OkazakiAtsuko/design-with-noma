import { CHARACTERS } from '../../assets/characters';
import { REQUESTERS, type PriorityZoneId } from '../../miniwork-data/requesters';
import { ZoneClassifyMiniWork, type ClassifyCard } from './ZoneClassifyMiniWork';

// ミニワーク1-7「要望をMust/Should/Could/Won'tに分けてみよう」
// 1-5で聞いた4人の要望を、優先度の5つの枠に仕分ける（原本: docs/ミニワークの集約.md 1-7）
const ZONES: { id: PriorityZoneId; label: string }[] = [
  { id: 'must', label: 'Must（絶対必要）' },
  { id: 'should', label: 'Should（できれば）' },
  { id: 'could', label: 'Could（余裕があれば）' },
  { id: 'wont', label: "Won't（今回は見送り）" },
  { id: 'constraint', label: '制約条件' },
];

const CARDS: ClassifyCard[] = REQUESTERS.map((requester) => ({
  id: requester.id,
  title: requester.name,
  iconSrc: CHARACTERS[requester.characterId].default,
  text: requester.request,
  correctZoneId: requester.correctZoneId,
  explanation: requester.zoneExplanation,
}));

interface RequestClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function RequestClassifyMiniWork({ itemKey, onComplete }: RequestClassifyMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="要望をMust/Should/Could/Won'tに分けてみよう"
      question="4人の要望カードを、ふさわしいと思う枠にドラッグして分類してみよう"
      zones={ZONES}
      cards={CARDS}
      cardLabel="要望カード"
      explanationPlacement="list"
    />
  );
}
