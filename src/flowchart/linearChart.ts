import type { FlowChartDefinition, FlowLayoutOverrides } from './types';

// 「開始 → 空の処理記号×n → 終了」を縦一列に矢印でつないだ直線の図を作る（2-3・2-5で使用）。
// slotIdsが処理記号のidになり、上から順に並ぶ。
export function buildLinearChart(slotIds: string[], layout?: FlowLayoutOverrides): FlowChartDefinition {
  const nodes = [
    { id: 'start', kind: 'terminal' as const, row: 0, col: 0, label: '開始' },
    ...slotIds.map((id, index) => ({ id, kind: 'process' as const, row: index + 1, col: 0 })),
    { id: 'end', kind: 'terminal' as const, row: slotIds.length + 1, col: 0, label: '終了' },
  ];
  return {
    nodes,
    edges: nodes.slice(1).map((node, index) => ({ from: nodes[index].id, to: node.id })),
    layout,
  };
}
