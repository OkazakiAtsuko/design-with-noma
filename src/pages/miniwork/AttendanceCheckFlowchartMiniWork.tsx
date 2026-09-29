import { useEffect, useRef, useState } from 'react';
import { DndContext, MeasuringStrategy, type DragEndEvent } from '@dnd-kit/core';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { DropZone } from '../../dragdrop/DropZone';
import { FlowChart } from '../../flowchart/FlowChart';
import { FlowLegend } from '../../flowchart/FlowLegend';
import { FlowchartSideLayout } from '../../flowchart/FlowchartSideLayout';
import { buildLinearChart } from '../../flowchart/linearChart';
import type { FlowNode } from '../../flowchart/types';
import { ATTENDANCE_CHECK_EMPLOYEE_COUNT, attendanceCheckStepText } from '../../miniwork-data/attendanceCheck';
import './AttendanceCheckFlowchartMiniWork.css';

// ミニワーク2-7「全員分を確認するのって……」
// 開始 → 空の処理記号×人数 → 終了 の直線のフロー（原本: docs/ミニワークの集約.md 2-7）。
// 同じ処理を何度も書く単調さを体感させるのが目的のため、順番のパズルにはせず、
// 山札から1枚ずつ出るカードを「次の空欄」にだけ置ける形にする（正誤判定はしない）。
const SLOT_IDS = Array.from({ length: ATTENDANCE_CHECK_EMPLOYEE_COUNT }, (_, index) => `slot-${index + 1}`);

// 文言が短いので2-3より小さい記号にする（それでも縦に長く、スクロールが必要）
const CHART = buildLinearChart(SLOT_IDS, {
  cellWidth: 260,
  cellHeight: 56,
  nodeSize: { process: { width: 260, height: 56 } },
});

interface AttendanceCheckFlowchartMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function AttendanceCheckFlowchartMiniWork({ itemKey, onComplete }: AttendanceCheckFlowchartMiniWorkProps) {
  const { session } = useAuth();
  const sensors = useDragDropSensors();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // 置いた枚数。上からplacedCount個の記号が埋まっていて、次の空欄はSLOT_IDS[placedCount]
  const [placedCount, setPlacedCount] = useState(0);

  const chartScrollRef = useRef<HTMLDivElement>(null);
  const nextSlotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('lesson_items')
        .select('id')
        .eq('item_key', itemKey)
        .single();

      if (error || !data) {
        setLoadError('ミニワークの読み込みに失敗しました。');
        return;
      }
      setLessonItemId(data.id);
    }

    void load();
  }, [itemKey]);

  // 置くたびに、次の空欄がフローチャートの枠の中央に来るようスクロールする
  // （枠の中だけを動かし、ページ全体はスクロールさせない）
  useEffect(() => {
    const container = chartScrollRef.current;
    const nextSlot = nextSlotRef.current;
    if (placedCount === 0 || !container || !nextSlot) return;
    const containerRect = container.getBoundingClientRect();
    const slotRect = nextSlot.getBoundingClientRect();
    container.scrollBy({
      top: slotRect.top - containerRect.top - (containerRect.height - slotRect.height) / 2,
      behavior: 'smooth',
    });
  }, [placedCount]);

  const remaining = ATTENDANCE_CHECK_EMPLOYEE_COUNT - placedCount;
  const allPlaced = remaining === 0;
  const nextSlotId = SLOT_IDS[placedCount];

  function handleDragEnd(event: DragEndEvent) {
    // 次の空欄以外は DropZone にしていないため、over は次の空欄か null のどちらか
    if (event.over && String(event.over.id) === nextSlotId) {
      setPlacedCount((count) => count + 1);
    }
  }

  async function handleFinish() {
    if (!session || !lessonItemId) return;
    setSaving(true);

    await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        answer_data: null, // 置いた内容は保存しない（完了したことのみ記録する）
      },
      { onConflict: 'user_id,lesson_item_id' },
    );

    setSaving(false);
    onComplete();
  }

  if (loadError) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <p role="alert">{loadError}</p>
      </div>
    );
  }

  function renderNode(node: FlowNode) {
    if (node.label !== undefined) {
      return node.label;
    }
    const index = SLOT_IDS.indexOf(node.id);
    if (index < placedCount) {
      return <div className="attendance-check-mini-work__filled">{attendanceCheckStepText(index + 1)}</div>;
    }
    if (index === placedCount) {
      return (
        <DropZone id={node.id} className="attendance-check-mini-work__next">
          <div ref={nextSlotRef} className="attendance-check-mini-work__next-inner">
            ここに置く
          </div>
        </DropZone>
      );
    }
    return null;
  }

  return (
    <div>
      <h1>全員分を確認するのって……</h1>
      <p className="user-mini-work__question">
        「主任が全員分（{ATTENDANCE_CHECK_EMPLOYEE_COUNT}人）の出勤簿をチェックする」を、端子と処理だけでフローチャートにしてみよう
      </p>

      <DndContext
        sensors={sensors}
        // フローチャート部分がスクロールするため、ドロップ先の位置をドラッグ中も測り直す
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
        onDragEnd={handleDragEnd}
      >
        <FlowchartSideLayout chart={<FlowChart chart={CHART} renderNode={renderNode} />} chartScrollRef={chartScrollRef}>
          <FlowLegend kinds={['terminal', 'process', 'decision']} />

          <p className="attendance-check-mini-work__deck-label">山札</p>
          <div className="attendance-check-mini-work__deck-area">
            <div className="attendance-check-mini-work__deck">
              {/* 残りの枚数に応じて、下に重なったカードを描いて束に見せる */}
              {remaining > 2 && <div className="attendance-check-mini-work__deck-layer attendance-check-mini-work__deck-layer--2" />}
              {remaining > 1 && <div className="attendance-check-mini-work__deck-layer attendance-check-mini-work__deck-layer--1" />}
              {!allPlaced ? (
                <DraggableChip key={placedCount} id={`card-${placedCount + 1}`} className="attendance-check-mini-work__card">
                  {attendanceCheckStepText(placedCount + 1)}
                </DraggableChip>
              ) : (
                <p className="attendance-check-mini-work__deck-empty">山札は空です</p>
              )}
            </div>
            <p className="attendance-check-mini-work__counter">
              残り<strong>{remaining}</strong>人
            </p>
          </div>
        </FlowchartSideLayout>
      </DndContext>

      {allPlaced && (
        <p className="attendance-check-mini-work__message">
          {ATTENDANCE_CHECK_EMPLOYEE_COUNT}人分、書き終わりました！……でも、もし社員が100人だったら？
        </p>
      )}

      <div className="user-actions">
        <Button onClick={() => void handleFinish()} disabled={!allPlaced || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
