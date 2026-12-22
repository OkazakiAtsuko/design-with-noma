import { useEffect, useRef, type MouseEvent, type RefObject } from 'react';

export interface GameLogLine {
  speakerName: string | null; // null = ナレーション（地の文）。話者名を表示しない
  text: string;
}

interface GameLogPanelProps {
  lines: GameLogLine[]; // 古い順
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>; // 閉じたときにフォーカスを戻す先
}

// 今の話でここまでに表示した文章を読み返すためのパネル。読むだけの機能のため、
// 再生位置や進捗を変更する手段は受け取らない。
export function GameLogPanel({ lines, onClose, returnFocusRef }: GameLogPanelProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const returnTarget = returnFocusRef.current;
    // 直前の会話から読み返せるよう、一番下（最新）を表示した状態で開く
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
    // せり上がりの途中でゲーム画面がスクロールしてしまわないよう、preventScrollを付ける
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => returnTarget?.focus({ preventScroll: true });
  }, [returnFocusRef]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
    // パネル内のタップでは閉じない
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="game-log-overlay" onClick={handleOverlayClick}>
      <div className="game-log-panel" role="dialog" aria-modal="true" aria-labelledby="game-log-title">
        <div className="game-log-panel__head">
          <h2 id="game-log-title" className="game-log-panel__title">
            ログ
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            className="game-log-panel__close"
            aria-label="ログを閉じる"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        {/* キーボードでもスクロールできるようtabIndexを付ける */}
        <div ref={listRef} className="game-log-panel__list" role="group" aria-label="これまでの会話" tabIndex={0}>
          {lines.map((line, index) => (
            <div key={index}>
              {line.speakerName && <div className="game-log-panel__speaker">{line.speakerName}</div>}
              <div className="game-log-panel__text">{line.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
