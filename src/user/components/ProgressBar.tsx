interface ProgressBarProps {
  value: number;
}

// 0〜100の割合を表すシンプルな進捗バー。
export function ProgressBar({ value }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className="user-progress-track"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="user-progress-fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}
