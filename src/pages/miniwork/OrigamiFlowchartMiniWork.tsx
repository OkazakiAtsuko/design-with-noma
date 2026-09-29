import { buildLinearChart } from '../../flowchart/linearChart';
import { PAPER_AIRPLANE_STEPS } from '../../miniwork-data/paperAirplaneSteps';
import { FlowchartDragDropMiniWork, type FlowchartCard } from './FlowchartDragDropMiniWork';

// ミニワーク2-3「紙飛行機の折り方のフローチャートを書いてみよう」
// 開始 → 空の処理記号×9 → 終了 の直線のフロー（原本: docs/ミニワークの集約.md 2-3）
const SLOT_IDS = PAPER_AIRPLANE_STEPS.map((_, index) => `slot-${index + 1}`);

const CHART = buildLinearChart(SLOT_IDS);

const CARDS: FlowchartCard[] = PAPER_AIRPLANE_STEPS.map((step, index) => ({
  id: step.id,
  text: step.text,
  correctNodeId: SLOT_IDS[index],
}));

interface OrigamiFlowchartMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function OrigamiFlowchartMiniWork({ itemKey, onComplete }: OrigamiFlowchartMiniWorkProps) {
  return (
    <FlowchartDragDropMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="紙飛行機の折り方のフローチャートを書いてみよう"
      question="手順カードを、フローチャートの処理記号にドラッグしてはめてみよう"
      chart={CHART}
      cards={CARDS}
      legendKinds={['terminal', 'process']}
      poolPlacement="side"
    />
  );
}
