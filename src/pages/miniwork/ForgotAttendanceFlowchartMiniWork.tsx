import type { FlowChartDefinition } from '../../flowchart/types';
import {
  ATTENDANCE_FORGOT_DECISION,
  ATTENDANCE_FORGOT_STEPS,
  ATTENDANCE_STEPS,
  type AttendanceStepId,
} from '../../miniwork-data/attendanceSteps';
import { FlowchartDragDropMiniWork, type FlowchartCard } from './FlowchartDragDropMiniWork';

// ミニワーク2-6「フローチャートを書き直してみよう」
// 2-5の出勤フローに「出勤簿を持ってきたか？」の判断を差し込んだ図（原本: docs/ミニワークの集約.md 2-6）。
// 2-5から引き継ぐ処理は文言入りで固定し、今回追加された判断・処理だけを空欄にする。
//
// 開始 → 判断 →（はい）出勤簿に出勤時刻を書く ─────────────┐
//             └（いいえ）主任に口頭で報告する → 主任が代わりに記入する ─┴→ 仕事をする → 出勤簿に退勤時刻を書く → 終了
const stepText = (id: AttendanceStepId) => ATTENDANCE_STEPS.find((step) => step.id === id)!.text;

const [REPORT_STEP, CHIEF_WRITES_STEP] = ATTENDANCE_FORGOT_STEPS;

const CHART: FlowChartDefinition = {
  nodes: [
    { id: 'start', kind: 'terminal', row: 0, col: 1, label: '開始' },
    { id: 'decision', kind: 'decision', row: 1, col: 1 },
    { id: 'write-clock-in', kind: 'process', row: 2, col: 0, label: stepText('write-clock-in') },
    { id: 'slot-report', kind: 'process', row: 2, col: 2 },
    { id: 'slot-chief-writes', kind: 'process', row: 3, col: 2 },
    { id: 'work', kind: 'process', row: 4, col: 1, label: stepText('work') },
    { id: 'write-clock-out', kind: 'process', row: 5, col: 1, label: stepText('write-clock-out') },
    { id: 'end', kind: 'terminal', row: 6, col: 1, label: '終了' },
  ],
  edges: [
    { from: 'start', to: 'decision' },
    { from: 'decision', to: 'write-clock-in', fromSide: 'left', label: 'はい' },
    { from: 'decision', to: 'slot-report', fromSide: 'right', label: 'いいえ' },
    { from: 'slot-report', to: 'slot-chief-writes' },
    { from: 'write-clock-in', to: 'work' },
    { from: 'slot-chief-writes', to: 'work' },
    { from: 'work', to: 'write-clock-out' },
    { from: 'write-clock-out', to: 'end' },
  ],
  // 3列を画面幅（最大700px）に収めつつ、「主任が代わりに記入する」「出勤簿を持ってきたか？」が
  // 収まるよう、2-4より少し大きい記号にする
  layout: {
    cellWidth: 200,
    cellHeight: 100,
    colGap: 30,
    nodeSize: {
      terminal: { width: 120, height: 40 },
      process: { width: 180, height: 64 },
      decision: { width: 200, height: 100 },
    },
  },
};

const CARDS: FlowchartCard[] = [
  { id: ATTENDANCE_FORGOT_DECISION.id, text: ATTENDANCE_FORGOT_DECISION.text, correctNodeId: 'decision' },
  { id: REPORT_STEP.id, text: REPORT_STEP.text, correctNodeId: 'slot-report' },
  { id: CHIEF_WRITES_STEP.id, text: CHIEF_WRITES_STEP.text, correctNodeId: 'slot-chief-writes' },
];

interface ForgotAttendanceFlowchartMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function ForgotAttendanceFlowchartMiniWork({ itemKey, onComplete }: ForgotAttendanceFlowchartMiniWorkProps) {
  return (
    <FlowchartDragDropMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="フローチャートを書き直してみよう"
      question="出勤簿を忘れた日の流れを、2-5のフローチャートに書き足してみよう"
      chart={CHART}
      cards={CARDS}
      legendKinds={['terminal', 'process', 'decision']}
      poolPlacement="top"
      explanation="2-5では『いつも通り』の流れだけを考えていました。でも実際の業務では『もし忘れたら？』のような場面が起こります。こうした例外を見つけて判断として書き足すことが、システムを作るうえで大切です"
    />
  );
}
