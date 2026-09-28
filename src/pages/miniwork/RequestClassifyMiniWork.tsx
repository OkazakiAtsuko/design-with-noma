import { useEffect, useState } from 'react';
import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { CHARACTERS } from '../../assets/characters';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { DropZone } from '../../dragdrop/DropZone';
import { ResultBadge } from '../../dragdrop/ResultBadge';
import { useZoneClassification } from '../../dragdrop/useZoneClassification';
import { REQUESTERS, type PriorityZoneId, type Requester } from '../../miniwork-data/requesters';
import './RequestClassifyMiniWork.css';

const ZONES: { id: PriorityZoneId; label: string }[] = [
  { id: 'must', label: 'Must（絶対必要）' },
  { id: 'should', label: 'Should（できれば）' },
  { id: 'could', label: 'Could（余裕があれば）' },
  { id: 'wont', label: "Won't（今回は見送り）" },
  { id: 'constraint', label: '制約条件' },
];

interface RequestClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function RequestClassifyMiniWork({ itemKey, onComplete }: RequestClassifyMiniWorkProps) {
  const { session } = useAuth();
  const sensors = useDragDropSensors();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const { assignments, checked, results, allPlaced, assign, checkAnswers } = useZoneClassification(
    REQUESTERS.map((r) => r.id),
  );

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
    if (!event.over) return;
    const targetId = String(event.over.id);
    assign(String(event.active.id), targetId === 'pool' ? null : targetId);
  }

  function handleCheckAnswers() {
    checkAnswers(Object.fromEntries(REQUESTERS.map((r) => [r.id, r.correctZoneId])));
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
        answer_data: null, // 振り分けた枠・正誤結果は保存しない（完了したことのみ記録する）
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

  function renderCard(requester: Requester) {
    return (
      <DraggableChip
        key={requester.id}
        id={requester.id}
        disabled={checked}
        className="request-classify-mini-work__card"
      >
        <div className="request-classify-mini-work__card-header">
          <img src={CHARACTERS[requester.characterId].default} alt={requester.name} />
          <span className="request-classify-mini-work__card-name">{requester.name}</span>
          {checked && results && <ResultBadge correct={results[requester.id]} />}
        </div>
        <p className="request-classify-mini-work__card-request">{requester.request}</p>
        {checked && <p className="request-classify-mini-work__card-explanation">{requester.zoneExplanation}</p>}
      </DraggableChip>
    );
  }

  const poolItems = REQUESTERS.filter((r) => assignments[r.id] === null);

  return (
    <div>
      <h1>要望をMust/Should/Could/Won&apos;tに分けてみよう</h1>
      <p className="user-mini-work__question">
        4人の要望カードを、ふさわしいと思う枠にドラッグして分類してみよう
      </p>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="request-classify-mini-work__pool">
          <p className="request-classify-mini-work__pool-label">要望カード</p>
          <DropZone id="pool" className="request-classify-mini-work__pool-zone">
            {poolItems.map((r) => renderCard(r))}
            {poolItems.length === 0 && (
              <p className="request-classify-mini-work__pool-empty">すべて振り分けました</p>
            )}
          </DropZone>
        </div>

        <div className="request-classify-mini-work__zones">
          {ZONES.map((zone) => (
            <DropZone key={zone.id} id={zone.id} className="request-classify-mini-work__zone">
              <div className="request-classify-mini-work__zone-label">{zone.label}</div>
              <div className="request-classify-mini-work__zone-cards">
                {REQUESTERS.filter((r) => assignments[r.id] === zone.id).map((r) => renderCard(r))}
              </div>
            </DropZone>
          ))}
        </div>
      </DndContext>

      {!checked ? (
        <div className="user-actions">
          <Button onClick={handleCheckAnswers} disabled={!allPlaced}>
            答え合わせ
          </Button>
        </div>
      ) : (
        <div className="user-actions">
          <Button onClick={() => void handleFinish()} disabled={saving}>
            {saving ? '記録中...' : '完了'}
          </Button>
        </div>
      )}
    </div>
  );
}
