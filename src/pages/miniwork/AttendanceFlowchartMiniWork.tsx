import { buildLinearChart } from '../../flowchart/linearChart';
import { ATTENDANCE_STEPS } from '../../miniwork-data/attendanceSteps';
import { FlowchartDragDropMiniWork, type FlowchartCard } from './FlowchartDragDropMiniWork';

// ミニワーク2-5「出勤時のフローチャートを書いてみよう」
// 開始 → 空の処理記号×3 → 終了 の直線のフロー（原本: docs/ミニワークの集約.md 2-5）
const SLOT_IDS = ATTENDANCE_STEPS.map((_, index) => `slot-${index + 1}`);

const CHART = buildLinearChart(SLOT_IDS);

const CARDS: FlowchartCard[] = ATTENDANCE_STEPS.map((step, index) => ({
  id: step.id,
  text: step.text,
  correctNodeId: SLOT_IDS[index],
}));

interface AttendanceFlowchartMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function AttendanceFlowchartMiniWork({ itemKey, onComplete }: AttendanceFlowchartMiniWorkProps) {
  return (
    <FlowchartDragDropMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="出勤時のフローチャートを書いてみよう"
      question="現場で聞いた出勤の記録のしかたを、フローチャートにしてみよう"
      chart={CHART}
      cards={CARDS}
      legendKinds={['terminal', 'process', 'decision']}
      poolPlacement="side"
      explanation="普段なにげなくやっている業務も、手順に分けるとフローチャートにできます。システムを作るときは、まず今の業務をこうして見える形にするところから始めます"
    />
  );
}
