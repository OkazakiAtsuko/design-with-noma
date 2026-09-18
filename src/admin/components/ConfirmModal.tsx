import { useEffect, useRef } from 'react';
import { Button } from './Button';

interface ConfirmModalProps {
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  danger?: boolean;
  confirmDisabled?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// 危険操作（認定取消・アカウント無効化等）は必ずこのモーダルを挟んで確認を取る。
// 誤操作防止のため、既定フォーカスはCancel側に置く。
export function ConfirmModal({
  title,
  description,
  confirmLabel,
  cancelLabel = 'キャンセル',
  danger = true,
  confirmDisabled = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelButtonRef.current?.focus();
  }, []);

  return (
    <div className="admin-modal-overlay" onClick={onCancel}>
      <div
        className="admin-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="admin-modal-title">{title}</h3>
        <p>{description}</p>
        <div className="admin-modal__actions">
          <Button variant="secondary" ref={cancelButtonRef} onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            onClick={onConfirm}
            disabled={confirmDisabled}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
