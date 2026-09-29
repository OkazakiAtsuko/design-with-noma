import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DndContext,
  DragOverlay,
  MeasuringStrategy,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { shuffle } from '../../lib/shuffle';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { DropZone } from '../../dragdrop/DropZone';
import { ResultBadge } from '../../dragdrop/ResultBadge';
import { useZoneClassification } from '../../dragdrop/useZoneClassification';
import { FlowChart } from '../../flowchart/FlowChart';
import { FlowLegend } from '../../flowchart/FlowLegend';
import { FlowchartSideLayout } from '../../flowchart/FlowchartSideLayout';
import type { FlowChartDefinition, FlowNode, FlowNodeKind } from '../../flowchart/types';
import { useFlowAnimation } from '../../flowchart/useFlowAnimation';
import { buildFlowWalk, type ChooseBranch, type FlowWalkStep } from '../../flowchart/walk';
import './FlowchartDragDropMiniWork.css';

export interface FlowchartCard {
  id: string;
  text: string;
  correctNodeId: string; // 正解の記号（chartのnode id）
}

interface FlowchartDragDropMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
  title: string;
  question: string;
  // labelを持つ記号は固定の文字（開始・終了など）、持たない記号はカードをはめる枠として表示する
  chart: FlowChartDefinition;
  cards: FlowchartCard[];
  legendKinds: FlowNodeKind[];
  // 'side': 縦長の図の横にカード置き場を置く（2-3・2-5）。図はスクロールできる
  // 'top': 横に広い図の上にカード置き場を置く（2-4）
  poolPlacement: 'side' | 'top';
  explanation?: string; // 答え合わせ後に表示する解説
  // 答え合わせ後に、図の動きを再現するアニメーションを再生する場合に指定する（2-8）。
  // 指定したときは、一度最後まで再生してから解説を表示し、完了ボタンを有効にする
  animation?: FlowchartAnimation;
}

export interface FlowchartAnimation {
  startNodeId: string; // たどり始める記号
  chooseBranch: ChooseBranch; // 判断記号でどちらの矢印へ進むか
  renderStatus: (step: FlowWalkStep | null) => ReactNode; // 再生中に表示するもの（カウンターなど）
}

// 「空の記号が並んだフローチャートに、カードをドラッグ&ドロップではめる」形式の
// ミニワーク共通の画面（2-3〜2-6・2-8）。各ミニワークは図・カード・文言を渡すだけにする。
// 答え合わせは1-7・1-8と同じ方式（○×を表示し、不正解のカードは正解の記号へ移動する）。
export function FlowchartDragDropMiniWork({
  itemKey,
  onComplete,
  title,
  question,
  chart,
  cards,
  legendKinds,
  poolPlacement,
  explanation,
  animation,
}: FlowchartDragDropMiniWorkProps) {
  const { session } = useAuth();
  const sensors = useDragDropSensors();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const cardIds = cards.map((card) => card.id);
  const { assignments, checked, results, allPlaced, assign, checkAnswers } = useZoneClassification(cardIds, {
    singleItemPerZone: true,
  });

  const [shuffledCardIds] = useState(() => shuffle(cardIds));

  // アニメーションでたどる順番。図のつながり（chart.edges）から求める
  const walkSteps = useMemo(
    () => (animation ? buildFlowWalk(chart, animation.startNodeId, animation.chooseBranch) : []),
    [chart, animation],
  );
  const { current: currentStep, playing, playedOnce, play } = useFlowAnimation(walkSteps);
  // アニメーションがないミニワークは、答え合わせだけで解説・完了へ進める
  const readyToFinish = checked && (!animation || playedOnce);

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

  function handleDragStart(event: DragStartEvent) {
    setActiveCardId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveCardId(null);
    if (!event.over) return;
    const targetId = String(event.over.id);
    assign(String(event.active.id), targetId === 'pool' ? null : targetId);
  }

  function handleCheckAnswers() {
    checkAnswers(Object.fromEntries(cards.map((card) => [card.id, card.correctNodeId])));
    // 不正解のカードは正解の記号へ移動するため、アニメーションは常に正しい図の上で動く
    if (animation) play();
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
        answer_data: null, // はめた位置・正誤結果は保存しない（完了したことのみ記録する）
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

  const cardById = new Map(cards.map((card) => [card.id, card]));
  const poolCardIds = shuffledCardIds.filter((id) => assignments[id] === null);

  // カードはどの記号に入れても同じ見た目（文字だけ）。記号の形を見て、入れる場所を考えてもらう
  function renderCard(cardId: string) {
    return (
      <DraggableChip key={cardId} id={cardId} disabled={checked} withOverlay className="flowchart-dnd-mini-work__card">
        {cardById.get(cardId)!.text}
        {checked && results && (
          <span className="flowchart-dnd-mini-work__badge">
            <ResultBadge correct={results[cardId]} />
          </span>
        )}
      </DraggableChip>
    );
  }

  function renderNode(node: FlowNode) {
    if (node.label !== undefined) {
      return node.label;
    }
    const placedCardId = cardIds.find((id) => assignments[id] === node.id);
    return (
      <DropZone id={node.id} className={`flowchart-dnd-mini-work__slot flowchart-dnd-mini-work__slot--${node.kind}`}>
        {placedCardId && renderCard(placedCardId)}
      </DropZone>
    );
  }

  const legend = <FlowLegend kinds={legendKinds} />;
  const pool = (
    <div>
      <p className="flowchart-dnd-mini-work__pool-label">カード</p>
      <DropZone id="pool" className={`flowchart-dnd-mini-work__pool flowchart-dnd-mini-work__pool--${poolPlacement}`}>
        {poolCardIds.map((id) => renderCard(id))}
        {poolCardIds.length === 0 && <p className="flowchart-dnd-mini-work__pool-empty">すべてはめました</p>}
      </DropZone>
    </div>
  );
  const status = animation && checked && (
    <div className="flowchart-dnd-mini-work__status">{animation.renderStatus(currentStep)}</div>
  );
  const flowChart = (
    <FlowChart
      chart={chart}
      renderNode={renderNode}
      highlightedNodeId={currentStep?.nodeId}
      highlightedEdge={currentStep?.viaEdge}
    />
  );

  return (
    <div>
      <h1>{title}</h1>
      <p className="user-mini-work__question">{question}</p>

      <DndContext
        sensors={sensors}
        // 'side'ではフローチャート部分がスクロールするため、ドロップ先の位置をドラッグ中も測り直す
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveCardId(null)}
      >
        {poolPlacement === 'side' ? (
          <FlowchartSideLayout chart={flowChart}>
            {legend}
            {pool}
            {status}
          </FlowchartSideLayout>
        ) : (
          <>
            <div className="flowchart-dnd-mini-work__top">
              <div>
                {pool}
                {status}
              </div>
              {legend}
            </div>
            <div className="flowchart-dnd-mini-work__chart">{flowChart}</div>
          </>
        )}

        <DragOverlay>
          {activeCardId && (
            <div className="flowchart-dnd-mini-work__card flowchart-dnd-mini-work__card--overlay">
              {cardById.get(activeCardId)!.text}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {readyToFinish && explanation && <p className="flowchart-dnd-mini-work__explanation">{explanation}</p>}

      {!checked ? (
        <div className="user-actions">
          <Button onClick={handleCheckAnswers} disabled={!allPlaced}>
            答え合わせ
          </Button>
        </div>
      ) : (
        <div className="user-actions">
          {animation && (
            <Button variant="secondary" type="button" onClick={play} disabled={!playedOnce || playing}>
              もう一度見る
            </Button>
          )}
          <Button onClick={() => void handleFinish()} disabled={!readyToFinish || saving}>
            {saving ? '記録中...' : '完了'}
          </Button>
        </div>
      )}
    </div>
  );
}
