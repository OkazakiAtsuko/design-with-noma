import { useEffect, useRef, type MouseEvent } from 'react';

interface MemoModalProps {
  episodeTitle: string;
  memo: string;
  onClose: () => void;
}

// 話の「Noma's Memo」を、今の画面に重ねて表示するモーダル。
// 背後の操作の無効化・Escで閉じる・閉じたときにフォーカスを戻す動作は、標準の<dialog>に任せる。
// フォーカスが戻るよう、必ずdialogのclose()で閉じてからonCloseを呼ぶ（closeイベント経由）。
export function MemoModal({ episodeTitle, memo, onClose }: MemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    // 中身はすべて子要素が覆っているため、dialog自身へのクリックは外側の暗い部分のタップにあたる
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="user-memo-modal"
      aria-labelledby="memo-modal-title"
      onClick={handleDialogClick}
      onClose={onClose}
    >
      <div className="user-memo-modal__content">
        <div className="user-memo-modal__head">
          <div>
            <h2 id="memo-modal-title" className="user-memo-modal__title">
              Noma's Memo
            </h2>
            <p className="user-memo-modal__episode">{episodeTitle}</p>
          </div>
          <button
            type="button"
            className="user-memo-modal__close"
            aria-label="メモを閉じる"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
        </div>
        {/* キーボードでもスクロールできるようtabIndexを付ける */}
        <div className="user-memo-modal__body" role="group" aria-label="メモの本文" tabIndex={0}>
          {memo}
        </div>
      </div>
    </dialog>
  );
}
