import './ResultBadge.css';

interface ResultBadgeProps {
  correct: boolean;
  // trueの場合、○の代わりに△を表示する（どちらとも言える、正解扱いの中間。5-1）
  ambiguous?: boolean;
}

// 「答え合わせ」後の正誤を示す丸バッジ。将来の分類系ミニワーク（3-4等）でも
// 使う想定の汎用コンポーネント。
export function ResultBadge({ correct, ambiguous = false }: ResultBadgeProps) {
  const kind = ambiguous ? 'ambiguous' : correct ? 'correct' : 'incorrect';
  return (
    <span className={`dragdrop-result-badge dragdrop-result-badge--${kind}`} aria-hidden="true">
      {ambiguous ? '△' : correct ? '○' : '×'}
    </span>
  );
}
