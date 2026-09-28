import { useState } from 'react';

// 「決まった枠に入れて正誤判定する」形式のドラッグ&ドロップ・ミニワーク共通の状態管理。
// item id / zone idという抽象的な文字列のみを扱い、要望データや枠の個数・ラベルなど
// ドメイン固有の情報は一切持たない（呼び出し側のミニワークが管理する）。
export function useZoneClassification(itemIds: string[]) {
  const [assignments, setAssignments] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(itemIds.map((id) => [id, null])),
  );
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean> | null>(null);

  function assign(itemId: string, zoneId: string | null) {
    if (checked) return;
    setAssignments((current) => ({ ...current, [itemId]: zoneId }));
  }

  function checkAnswers(correctZoneByItemId: Record<string, string>) {
    const nextResults: Record<string, boolean> = {};
    const corrected: Record<string, string | null> = { ...assignments };

    for (const id of itemIds) {
      const isCorrect = assignments[id] === correctZoneByItemId[id];
      nextResults[id] = isCorrect;
      if (!isCorrect) {
        corrected[id] = correctZoneByItemId[id]; // 正解の枠へ移動して正解を示す
      }
    }

    setAssignments(corrected);
    setResults(nextResults);
    setChecked(true);
  }

  const allPlaced = itemIds.every((id) => assignments[id] !== null);

  return { assignments, checked, results, allPlaced, assign, checkAnswers };
}
