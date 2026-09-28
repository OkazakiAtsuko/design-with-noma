import './ResultBadge.css';

interface ResultBadgeProps {
  correct: boolean;
}

// 「答え合わせ」後の正誤を示す丸バッジ。将来の分類系ミニワーク（3-4等）でも
// 使う想定の汎用コンポーネント。
export function ResultBadge({ correct }: ResultBadgeProps) {
  return (
    <span
      className={['dragdrop-result-badge', correct ? 'dragdrop-result-badge--correct' : 'dragdrop-result-badge--incorrect']
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      {correct ? '○' : '×'}
    </span>
  );
}
