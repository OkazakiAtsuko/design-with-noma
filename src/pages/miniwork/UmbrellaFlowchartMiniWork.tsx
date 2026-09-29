import type { FlowChartDefinition } from '../../flowchart/types';
import { FlowchartDragDropMiniWork, type FlowchartCard } from './FlowchartDragDropMiniWork';

// ミニワーク2-4「傘を持つ？持たない？」
// 原本: docs/ミニワークの集約.md 2-4（正解の図: docs/images/minwork-2-4.png）
// 開始 → 判断 →（はい）傘を持つ／（いいえ）傘を持たない → 合流して終了
const CHART: FlowChartDefinition = {
  nodes: [
    { id: 'start', kind: 'terminal', row: 0, col: 1, label: '開始' },
    { id: 'decision', kind: 'decision', row: 1, col: 1 },
    { id: 'process-yes', kind: 'process', row: 2, col: 0 },
    { id: 'process-no', kind: 'process', row: 2, col: 2 },
    { id: 'end', kind: 'terminal', row: 3, col: 1, label: '終了' },
  ],
  edges: [
    { from: 'start', to: 'decision' },
    { from: 'decision', to: 'process-yes', fromSide: 'left', label: 'はい' },
    { from: 'decision', to: 'process-no', fromSide: 'right', label: 'いいえ' },
    { from: 'process-yes', to: 'end' },
    { from: 'process-no', to: 'end' },
  ],
  // 3列を画面幅（最大700px）に収めるため、2-3より小さい記号にする
  layout: {
    cellWidth: 190,
    cellHeight: 96,
    colGap: 36,
    nodeSize: {
      terminal: { width: 120, height: 40 },
      process: { width: 170, height: 52 },
      decision: { width: 190, height: 96 },
    },
  },
};

const CARDS: FlowchartCard[] = [
  { id: 'rain-question', text: '雨が降っている？', correctNodeId: 'decision' },
  { id: 'take-umbrella', text: '傘を持つ', correctNodeId: 'process-yes' },
  { id: 'no-umbrella', text: '傘を持たない', correctNodeId: 'process-no' },
];

interface UmbrellaFlowchartMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function UmbrellaFlowchartMiniWork({ itemKey, onComplete }: UmbrellaFlowchartMiniWorkProps) {
  return (
    <FlowchartDragDropMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="傘を持つ？持たない？"
      question="「雨が降っていたら、傘を持つ。雨が降っていない場合は傘を持たない」を、フローチャートにしてみよう"
      chart={CHART}
      cards={CARDS}
      legendKinds={['terminal', 'process', 'decision']}
      poolPlacement="top"
      explanation="『雨が降っている？』のように、はい／いいえで答えられる問いかけは判断記号に入ります。答えによって、次にやることが変わります"
    />
  );
}
