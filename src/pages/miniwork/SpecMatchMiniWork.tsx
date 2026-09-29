import { useEffect, useState } from 'react';
import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { shuffle } from '../../lib/shuffle';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { DropZone } from '../../dragdrop/DropZone';
import { ResultBadge } from '../../dragdrop/ResultBadge';
import { useZoneClassification } from '../../dragdrop/useZoneClassification';
import './SpecMatchMiniWork.css';

type SpecFieldId = 'precondition' | 'trigger' | 'behavior' | 'exception' | 'acceptance';

interface SpecField {
  id: SpecFieldId;
  label: string; // 表の左列固定ラベル
  content: string; // カードの文面（正解の内容）
  guide: string; // 答え合わせ後に表示する解説
}

const SPEC_FIELDS: SpecField[] = [
  {
    id: 'precondition',
    label: '前提条件',
    content: '打刻アプリを起動しているが、通信不可の状態',
    guide: 'その機能が動くときの「状況」を書く',
  },
  {
    id: 'trigger',
    label: 'トリガー（きっかけ）',
    content: 'ユーザーが打刻ボタンを押す',
    guide: '機能が動き出す「きっかけ」となる操作や出来事を書く',
  },
  {
    id: 'behavior',
    label: '期待する動作',
    content:
      '打刻時刻と位置情報を端末内に一時保存し、「オフライン保存中」と表示。通信が回復したら自動でサーバーに送信',
    guide: 'システムが「何をするか」を書く',
  },
  {
    id: 'exception',
    label: '例外・エラーの動作',
    content:
      '同一日に複数回のオフライン打刻があった場合は全件記録し、最終判定は承認者が確認する。送信失敗が3回続いたら本人に通知する',
    guide: '「うまくいかないとき」にどうするかを書く',
  },
  {
    id: 'acceptance',
    label: '受け入れ条件',
    content: '機内モードで打刻→時刻がローカルに残る／通信回復後1分以内に自動送信される／送信履歴が管理画面から確認できる',
    guide: '「何を確認できたら完成」とするかを書く',
  },
];

interface SpecMatchMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function SpecMatchMiniWork({ itemKey, onComplete }: SpecMatchMiniWorkProps) {
  const { session } = useAuth();
  const sensors = useDragDropSensors();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const { assignments, checked, results, allPlaced, assign, checkAnswers } = useZoneClassification(
    SPEC_FIELDS.map((f) => f.id),
    { singleItemPerZone: true },
  );

  const [shuffledFieldIds] = useState(() => shuffle(SPEC_FIELDS.map((f) => f.id)));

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
    checkAnswers(Object.fromEntries(SPEC_FIELDS.map((f) => [f.id, f.id])));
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

  function renderCard(field: SpecField) {
    return (
      <DraggableChip key={field.id} id={field.id} disabled={checked} className="spec-match-mini-work__card">
        <div className="spec-match-mini-work__card-header">
          <p className="spec-match-mini-work__card-content">{field.content}</p>
          {checked && results && <ResultBadge correct={results[field.id]} />}
        </div>
        {checked && <p className="spec-match-mini-work__card-guide">{field.guide}</p>}
      </DraggableChip>
    );
  }

  const fieldById = new Map(SPEC_FIELDS.map((f) => [f.id, f]));
  const poolFieldIds = shuffledFieldIds.filter((id) => assignments[id] === null);

  return (
    <div>
      <h1>仕様書に落とし込もう</h1>
      <p className="user-mini-work__question">
        カードを、仕様書のふさわしい欄にドラッグして当てはめてみよう
      </p>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <table className="spec-match-mini-work__table">
          <tbody>
            {SPEC_FIELDS.map((field) => {
              const placedId = SPEC_FIELDS.map((f) => f.id).find((id) => assignments[id] === field.id);
              return (
                <tr key={field.id}>
                  <th>{field.label}</th>
                  <td>
                    <DropZone id={field.id} className="spec-match-mini-work__slot">
                      {placedId && renderCard(fieldById.get(placedId)!)}
                    </DropZone>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="spec-match-mini-work__pool">
          <p className="spec-match-mini-work__pool-label">内容カード</p>
          <DropZone id="pool" className="spec-match-mini-work__pool-zone">
            {poolFieldIds.map((id) => renderCard(fieldById.get(id)!))}
            {poolFieldIds.length === 0 && (
              <p className="spec-match-mini-work__pool-empty">すべて振り分けました</p>
            )}
          </DropZone>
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
