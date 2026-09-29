import type { ClassifyCard } from './ZoneClassifyMiniWork';

// 仕分けミニワーク（ZoneClassifyMiniWork）で、入れ替えてもよいカード（interchangeableGroupが同じカード。
// 3-4の2枚の「社員ID」など）について、各カードが「どのカードの正解（枠と解説）を受け持つか」を決める。
// 答え合わせの直前に呼び、結果の正解の枠をuseZoneClassificationのcheckAnswersにそのまま渡す。
//
// 1. グループ内の各カードが今置かれている枠を正解に持つカードがまだ残っていれば、それを受け持つ（→ ○）
// 2. 残ったカードには、残りの正解を順に割り当てる（→ ×。答え合わせでその正しい枠へ移動する）
// グループに入っていないカードは、自分自身を受け持つ。
// これにより「各枠に正しい枚数ずつ入っていれば、どのカードがどの枠でも○」になる。
export function resolveInterchangeableCards(
  cards: ClassifyCard[],
  assignments: Record<string, string | null>,
): Record<string, ClassifyCard> {
  const result: Record<string, ClassifyCard> = {};
  const groups = new Map<string, ClassifyCard[]>();

  for (const card of cards) {
    if (card.interchangeableGroup === undefined) {
      result[card.id] = card;
    } else {
      groups.set(card.interchangeableGroup, [...(groups.get(card.interchangeableGroup) ?? []), card]);
    }
  }

  for (const members of groups.values()) {
    const remaining = [...members];
    const unresolved: ClassifyCard[] = [];
    for (const member of members) {
      const index = remaining.findIndex((source) => source.correctZoneId === assignments[member.id]);
      if (index === -1) {
        unresolved.push(member);
      } else {
        result[member.id] = remaining[index];
        remaining.splice(index, 1);
      }
    }
    unresolved.forEach((member, index) => {
      result[member.id] = remaining[index];
    });
  }

  return result;
}
