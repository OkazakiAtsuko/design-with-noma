import type { FlowChartDefinition } from '../../flowchart/types';
import {
  ATTENDANCE_CHECK_EMPLOYEE_COUNT,
  ATTENDANCE_CHECK_LOOP_CONDITION_TEXT,
  ATTENDANCE_CHECK_LOOP_STEP_TEXT,
} from '../../miniwork-data/attendanceCheck';
import { FlowchartDragDropMiniWork, type FlowchartAnimation, type FlowchartCard } from './FlowchartDragDropMiniWork';

// ミニワーク2-8「ループさせてみよう！」
// 2-7で15個並べた処理を、判断記号を使ったループで書き直した図
// （原本: docs/ミニワークの集約.md 2-8、正解の図: docs/images/minwork-2-8.png）。
//
// 開始 → 出勤簿を1人分確認する → 全員分チェックしたか？ →（はい）終了
//              ↑_______________________（いいえ）___|
const PROCESS_NODE_ID = 'slot-process';

const CHART: FlowChartDefinition = {
  nodes: [
    { id: 'start', kind: 'terminal', row: 0, col: 0, label: '開始' },
    { id: PROCESS_NODE_ID, kind: 'process', row: 1, col: 0 },
    { id: 'slot-decision', kind: 'decision', row: 2, col: 0 },
    { id: 'end', kind: 'terminal', row: 3, col: 0, label: '終了' },
  ],
  edges: [
    { from: 'start', to: PROCESS_NODE_ID },
    { from: PROCESS_NODE_ID, to: 'slot-decision' },
    { from: 'slot-decision', to: 'end', label: 'はい' },
    { from: 'slot-decision', to: PROCESS_NODE_ID, fromSide: 'left', toSide: 'left', label: 'いいえ' },
  ],
  // ループの線は記号の左側の外を通るため、記号の幅をセル幅より狭くして左に余白を作る
  layout: {
    cellWidth: 340,
    cellHeight: 100,
    nodeSize: {
      process: { width: 260, height: 56 },
      decision: { width: 240, height: 100 },
    },
  },
};

const CARDS: FlowchartCard[] = [
  { id: 'loop-step', text: ATTENDANCE_CHECK_LOOP_STEP_TEXT, correctNodeId: PROCESS_NODE_ID },
  { id: 'loop-condition', text: ATTENDANCE_CHECK_LOOP_CONDITION_TEXT, correctNodeId: 'slot-decision' },
];

// 答え合わせ後、ループの動きを再現する。処理を通った回数が人数に届くまでは「いいえ」で戻り、
// 届いたら「はい」で終了へ進む（たどる順番は図のつながりから求める）
const ANIMATION: FlowchartAnimation = {
  startNodeId: 'start',
  chooseBranch: (_node, outgoing, visits) => {
    const checkedAll = (visits[PROCESS_NODE_ID] ?? 0) >= ATTENDANCE_CHECK_EMPLOYEE_COUNT;
    return outgoing.find((edge) => edge.label === (checkedAll ? 'はい' : 'いいえ'))!;
  },
  renderStatus: (step) => {
    if (step?.nodeId === 'end') return `${ATTENDANCE_CHECK_EMPLOYEE_COUNT}人分チェック完了！`;
    const count = step?.visits[PROCESS_NODE_ID] ?? 0;
    return count === 0 ? 'スタート' : `${count}人目`;
  },
};

interface AttendanceLoopFlowchartMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function AttendanceLoopFlowchartMiniWork({ itemKey, onComplete }: AttendanceLoopFlowchartMiniWorkProps) {
  return (
    <FlowchartDragDropMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="ループさせてみよう！"
      question="2-7の「全員分の出勤簿をチェックする」を、判断記号を使ったループで書き直してみよう"
      chart={CHART}
      cards={CARDS}
      legendKinds={['terminal', 'process', 'decision']}
      poolPlacement="side"
      explanation="2-7では15人分の処理を15個並べました。ループを使えば、処理は1つだけ。社員が100人になっても、フローチャートは変わりません"
      animation={ANIMATION}
    />
  );
}
