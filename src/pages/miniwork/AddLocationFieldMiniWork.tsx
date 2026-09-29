import { useEffect, useState } from 'react';
import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { DropZone } from '../../dragdrop/DropZone';
import { ATTENDANCE_TABLES, initialFields } from '../../miniwork-data/attendanceTables';
import { OFFLINE_CLOCK_IN_FEATURES } from '../../miniwork-data/offlineClockInFeatures';
import { DataTableHeading, DataTableRowContent } from './DataTable';
import './AddLocationFieldMiniWork.css';

// ミニワーク3-6「必要なデータを追加してみよう！」
// 3-5で見つかった「出勤記録棚に位置情報が抜けていた」問題を、棚の空の行に位置情報のカードを置いて直す
// （原本: docs/ミニワークの集約.md 3-6）。置ける場所は空の行1つだけなので、正誤判定はしない。
const ATTENDANCE_TABLE = ATTENDANCE_TABLES.find((table) => table.id === 'attendance-table')!;
const FIXED_FIELDS = initialFields(ATTENDANCE_TABLE); // 最初の設計の5項目（動かせない）
const ADDED_FIELD = ATTENDANCE_TABLE.fields.find((field) => field.addedAfterReview)!; // 位置情報

// 3-5の機能①「打刻時刻・位置情報を端末内に一時保存する」
const SAVE_LOCALLY_FEATURE = OFFLINE_CLOCK_IN_FEATURES.find((feature) => feature.id === 'save-locally')!;

const EMPTY_ROW_ID = 'empty-row';

// 文の中の、追加した項目名（「位置情報」）の部分を強調する
function highlightFieldName(text: string, fieldName: string) {
  const parts = text.split(fieldName);
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 && <mark className="add-location-mini-work__mark">{fieldName}</mark>}
    </span>
  ));
}

interface AddLocationFieldMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function AddLocationFieldMiniWork({ itemKey, onComplete }: AddLocationFieldMiniWorkProps) {
  const { session } = useAuth();
  const sensors = useDragDropSensors();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [placed, setPlaced] = useState(false);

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

  function handleDragEnd(event: DragEndEvent) {
    // 空の行以外は DropZone にしていないため、over は空の行か null のどちらか
    if (event.over && String(event.over.id) === EMPTY_ROW_ID) {
      setPlaced(true);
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

  return (
    <div>
      <h1>必要なデータを追加してみよう！</h1>
      <p className="user-mini-work__question">
        出勤記録棚に抜けていた「{ADDED_FIELD.name}」のカードを、棚の空いている行にドラッグして追加しよう
      </p>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="add-location-mini-work__columns">
          <div className="data-table">
            <DataTableHeading label={ATTENDANCE_TABLE.name} />
            <div className="data-table__rows">
              {FIXED_FIELDS.map((field) => (
                <div key={field.id} className="data-table__row">
                  <DataTableRowContent title={field.name} text={field.description} />
                </div>
              ))}
              {placed ? (
                <div className="data-table__row data-table__row--highlighted">
                  <DataTableRowContent title={ADDED_FIELD.name} text={ADDED_FIELD.description} />
                </div>
              ) : (
                <DropZone id={EMPTY_ROW_ID} className="add-location-mini-work__empty-row">
                  ここに置く
                </DropZone>
              )}
            </div>
          </div>

          <div>
            <p className="add-location-mini-work__card-label">カード</p>
            {!placed ? (
              <DraggableChip id={ADDED_FIELD.id} className="add-location-mini-work__card">
                <span className="add-location-mini-work__card-title">{ADDED_FIELD.name}</span>
                <span className="add-location-mini-work__card-text">{ADDED_FIELD.description}</span>
              </DraggableChip>
            ) : (
              <p className="add-location-mini-work__card-empty">棚に追加しました</p>
            )}
          </div>
        </div>
      </DndContext>

      {placed && (
        <>
          <figure className="user-mini-work__subject">
            <figcaption className="user-mini-work__subject-label">3-5の機能①</figcaption>
            <p className="user-mini-work__subject-text">
              {highlightFieldName(SAVE_LOCALLY_FEATURE.text, ADDED_FIELD.name)}
            </p>
          </figure>
          <p className="add-location-mini-work__message">
            機能で位置情報を保存しているのに、記録する棚がありませんでした。画面・機能・データを見比べると、こうした抜けに気づけます
          </p>
        </>
      )}

      <div className="user-actions">
        <Button onClick={() => void handleFinish()} disabled={!placed || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
