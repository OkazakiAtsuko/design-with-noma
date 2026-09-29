// 配列をランダムな順番に並べ替えた新しい配列を返す（Fisher–Yates）。元の配列は変更しない。
export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
