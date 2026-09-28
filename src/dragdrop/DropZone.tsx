import type { ReactNode } from 'react';
import { useDroppable } from '@dnd-kit/core';
import './DropZone.css';

interface DropZoneProps {
  id: string;
  className?: string;
  children: ReactNode;
}

// ドラッグ&ドロップ系ミニワーク共通の「ドロップ先」の薄いラッパー。
// ラベル・見出し・箱の見た目（枠線・背景など）はミニワークごとに異なるため持たない。
export function DropZone({ id, className, children }: DropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  const classes = ['dragdrop-zone', isOver ? 'dragdrop-zone--over' : '', className].filter(Boolean).join(' ');

  return (
    <div ref={setNodeRef} className={classes}>
      {children}
    </div>
  );
}
