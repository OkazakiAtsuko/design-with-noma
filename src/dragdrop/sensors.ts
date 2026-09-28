import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';

// PC専用のドラッグ&ドロップ・ミニワーク共通のセンサー設定。
// activationConstraintでクリック直後の微小な移動をドラッグ開始と誤認しないようにする。
// タッチ操作は対象外のためTouchSensorは追加しない。
export function useDragDropSensors() {
  return useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );
}
