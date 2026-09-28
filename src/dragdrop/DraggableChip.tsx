import type { CSSProperties, ReactNode } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import './DraggableChip.css';

interface DraggableChipProps {
  id: string;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

// ドラッグ&ドロップ系ミニワーク共通の「つまんで動かせる小片」の見た目・transform処理。
// ドロップ先（自由配置／固定枠など）はミニワークごとに異なるため、ここでは持たない。
export function DraggableChip({ id, disabled, className, style, children }: DraggableChipProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id, disabled });

  const combinedStyle: CSSProperties = {
    ...style,
    transform: transform ? CSS.Translate.toString(transform) : style?.transform,
  };

  const classes = ['dragdrop-chip', isDragging ? 'dragdrop-chip--dragging' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={setNodeRef} style={combinedStyle} className={classes} {...listeners} {...attributes}>
      {children}
    </div>
  );
}
