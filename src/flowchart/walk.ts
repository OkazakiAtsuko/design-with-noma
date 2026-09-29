import type { FlowChartDefinition, FlowEdge, FlowNode } from './types';

export interface FlowWalkStep {
  nodeId: string; // この時点でいる記号
  viaEdge?: FlowEdge; // ここに来るときに通った矢印（最初のステップにはない）
  visits: Record<string, number>; // 各記号をこの時点までに何回通ったか（この記号を含む）
}

// 出る矢印が2本以上ある記号（判断）で、どの矢印へ進むかを決める
export type ChooseBranch = (node: FlowNode, outgoing: FlowEdge[], visits: Record<string, number>) => FlowEdge;

const MAX_STEPS = 500; // chooseBranchの条件を誤っても無限ループにならないための上限

// フローチャートのつながり（chart.edges）をstartNodeIdからたどった順番を返す。
// 出る矢印が1本ならそのまま進み、2本以上ならchooseBranchに選ばせ、出る矢印がない記号（終了）で止まる。
// 図の動きを再現するアニメーション（2-8のループ）で使う。
export function buildFlowWalk(
  chart: FlowChartDefinition,
  startNodeId: string,
  chooseBranch: ChooseBranch,
): FlowWalkStep[] {
  const nodeById = new Map(chart.nodes.map((node) => [node.id, node]));
  const steps: FlowWalkStep[] = [];
  let visits: Record<string, number> = {};
  let nodeId = startNodeId;
  let viaEdge: FlowEdge | undefined;

  while (steps.length < MAX_STEPS) {
    visits = { ...visits, [nodeId]: (visits[nodeId] ?? 0) + 1 };
    steps.push({ nodeId, viaEdge, visits });

    const outgoing = chart.edges.filter((edge) => edge.from === nodeId);
    if (outgoing.length === 0) break;
    const edge = outgoing.length === 1 ? outgoing[0] : chooseBranch(nodeById.get(nodeId)!, outgoing, visits);
    viaEdge = edge;
    nodeId = edge.to;
  }

  return steps;
}
