import { useState } from 'react';
import type { ReactNode } from 'react';
import { DndContext, useDroppable, type DragEndEvent } from '@dnd-kit/core';
import { markCompleted } from '../../lib/progressStore';
import { Button } from '../../user/components/Button';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { STICKERS, STICKER_IDS, STICKER_LABELS, type StickerId } from '../../assets/stickers';
import documentPlaceholder from '../../assets/game/backgrounds/document_placeholder.svg';
import './StickerMiniWork.css';

const MAX_STICKERS = STICKER_IDS.length;
const TRAY_PREFIX = 'tray:';
const PLACED_PREFIX = 'placed:';

interface PlacedSticker {
  placementId: string;
  stickerId: StickerId;
  xPct: number; // 0-100, ボード幅に対する割合
  yPct: number; // 0-100, ボード高さに対する割合
}

interface StickerMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

// 資料画像の全体を1つのドロップ先として扱う。3-4（棚への分類）は複数の固定枠が
// ドロップ先になるため、このコンポーネントは1-1専用（土台が異なるため共有しない）。
function DocumentBoard({ children }: { children: ReactNode }) {
  const { setNodeRef } = useDroppable({ id: 'board' });
  return (
    <div
      ref={setNodeRef}
      className="sticker-mini-work__board"
      style={{ backgroundImage: `url(${documentPlaceholder})` }}
    >
      {children}
    </div>
  );
}

export function StickerMiniWork({ itemKey, onComplete }: StickerMiniWorkProps) {
  const sensors = useDragDropSensors();

  const [placed, setPlaced] = useState<PlacedSticker[]>([]);

  function handleDragEnd(event: DragEndEvent) {
    // ボード外へのドロップは無視する（新規配置はキャンセル、再配置は元の位置を維持）
    if (!event.over || event.over.id !== 'board') return;

    const boardRect = event.over.rect;
    const activeRect = event.active.rect.current.translated;
    if (!activeRect) return;

    const centerX = activeRect.left + activeRect.width / 2;
    const centerY = activeRect.top + activeRect.height / 2;
    const xPct = clamp(((centerX - boardRect.left) / boardRect.width) * 100, 0, 100);
    const yPct = clamp(((centerY - boardRect.top) / boardRect.height) * 100, 0, 100);

    const activeId = String(event.active.id);
    if (activeId.startsWith(TRAY_PREFIX)) {
      const stickerId = activeId.slice(TRAY_PREFIX.length) as StickerId;
      setPlaced((current) => [...current, { placementId: crypto.randomUUID(), stickerId, xPct, yPct }]);
    } else if (activeId.startsWith(PLACED_PREFIX)) {
      const placementId = activeId.slice(PLACED_PREFIX.length);
      setPlaced((current) =>
        current.map((sticker) => (sticker.placementId === placementId ? { ...sticker, xPct, yPct } : sticker)),
      );
    }
  }

  function handleDelete(placementId: string) {
    setPlaced((current) => current.filter((sticker) => sticker.placementId !== placementId));
  }

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
  }

  const placedKinds = new Set(placed.map((sticker) => sticker.stickerId));
  const availableStickerIds = STICKER_IDS.filter((id) => !placedKinds.has(id));
  const canComplete = placed.length >= 1;

  return (
    <div>
      <h1>資料をいい感じにしよう</h1>
      <p className="user-mini-work__question">
        資料の好きな場所にシールを貼ってください。貼り終えたら「完了」を押してください。
      </p>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="sticker-mini-work">
          <DocumentBoard>
            {placed.map((sticker) => (
              <div
                key={sticker.placementId}
                className="sticker-mini-work__placed"
                style={{ left: `${sticker.xPct}%`, top: `${sticker.yPct}%` }}
              >
                <DraggableChip id={`${PLACED_PREFIX}${sticker.placementId}`} className="sticker-mini-work__chip">
                  <img src={STICKERS[sticker.stickerId]} alt={STICKER_LABELS[sticker.stickerId]} draggable={false} />
                </DraggableChip>
                <button
                  type="button"
                  className="sticker-mini-work__delete-btn"
                  aria-label={`${STICKER_LABELS[sticker.stickerId]}を削除`}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => handleDelete(sticker.placementId)}
                >
                  ×
                </button>
              </div>
            ))}
          </DocumentBoard>

          <div className="sticker-mini-work__tray">
            <p className="sticker-mini-work__tray-label">
              シール（{MAX_STICKERS - availableStickerIds.length}/{MAX_STICKERS}）
            </p>
            <div className="sticker-mini-work__tray-items">
              {availableStickerIds.map((id) => (
                <DraggableChip key={id} id={`${TRAY_PREFIX}${id}`} className="sticker-mini-work__chip">
                  <img src={STICKERS[id]} alt={STICKER_LABELS[id]} draggable={false} />
                </DraggableChip>
              ))}
              {availableStickerIds.length === 0 && (
                <p className="sticker-mini-work__tray-empty">すべて貼り終えました</p>
              )}
            </div>

            <div className="user-actions">
              <Button onClick={handleFinish} disabled={!canComplete}>
                完了
              </Button>
            </div>
          </div>
        </div>
      </DndContext>
    </div>
  );
}
