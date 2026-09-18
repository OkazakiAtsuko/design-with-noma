import { Button } from './Button';

export type EpisodeState = 'completed' | 'current' | 'locked';

interface EpisodeRowProps {
  title: string;
  state: EpisodeState;
  onPlay?: () => void;
}

// 話（エピソード）1件の3状態表示。lockedはボタンを描画せずタップ不可にする。
export function EpisodeRow({ title, state, onPlay }: EpisodeRowProps) {
  return (
    <div className={`user-episode-row user-episode-row--${state}`}>
      <div className="user-episode-row__title">
        <span className="user-episode-row__icon" aria-hidden="true">
          {state === 'completed' && '✓'}
          {state === 'locked' && '🔒'}
        </span>
        <span>{title}</span>
      </div>

      {state === 'completed' && (
        <button type="button" className="user-episode-row__review-link" onClick={onPlay}>
          見直す
        </button>
      )}
      {state === 'current' && (
        <Button variant="primary" onClick={onPlay}>
          つづきから
        </Button>
      )}
    </div>
  );
}
