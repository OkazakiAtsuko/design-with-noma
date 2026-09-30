import type { ClassifyCard } from './ZoneClassifyMiniWork';

// 仕分けミニワーク（ZoneClassifyMiniWork）で、どちらとも言えるカード（ambiguousを指定したカード。
// 5-1の「完成後、自分で動作確認する時間」など）の答え合わせの扱いを決める。
// 答え合わせの直前、resolveInterchangeableCardsのあとに呼ぶ。
//
// - 受け持つカード（sources）にambiguousがあり、今置かれている枠がそのzoneIdsに含まれていれば、
//   置いた枠をそのまま正解の枠とする（→ useZoneClassificationでは○扱いになり、移動しない）。
//   そのカードはambiguousIdsに入れ、表示では○の代わりに△を出す。
// - それ以外のカードは、受け持つカードのcorrectZoneIdを正解の枠とする（今までどおり）。
export function resolveAmbiguousCards(
  cards: ClassifyCard[],
  sources: Record<string, ClassifyCard>,
  assignments: Record<string, string | null>,
): { correctZoneByCardId: Record<string, string>; ambiguousIds: Set<string> } {
  const correctZoneByCardId: Record<string, string> = {};
  const ambiguousIds = new Set<string>();

  for (const card of cards) {
    const source = sources[card.id];
    const placedZoneId = assignments[card.id];
    if (source.ambiguous && placedZoneId !== null && source.ambiguous.zoneIds.includes(placedZoneId)) {
      correctZoneByCardId[card.id] = placedZoneId;
      ambiguousIds.add(card.id);
    } else {
      correctZoneByCardId[card.id] = source.correctZoneId;
    }
  }

  return { correctZoneByCardId, ambiguousIds };
}
