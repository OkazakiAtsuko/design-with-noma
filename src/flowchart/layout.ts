import type { FlowLayout, FlowLayoutOverrides, FlowNode, FlowSide } from './types';

// 記号の配置は画面上の要素の実寸を測らず、行・列と大きさの設定だけから計算する。
// 記号（HTML）と矢印（SVG）が同じ座標系を共有するため、ずれが起きない。
export const DEFAULT_FLOW_LAYOUT: FlowLayout = {
  cellWidth: 330,
  cellHeight: 76,
  rowGap: 32,
  colGap: 64,
  nodeSize: {
    terminal: { width: 160, height: 44 },
    process: { width: 330, height: 76 },
    decision: { width: 330, height: 76 },
  },
};

const PADDING = 8; // ドロップ中の枠線（outline）が切れないための余白

export function resolveLayout(overrides?: FlowLayoutOverrides): FlowLayout {
  return {
    ...DEFAULT_FLOW_LAYOUT,
    ...overrides,
    nodeSize: { ...DEFAULT_FLOW_LAYOUT.nodeSize, ...overrides?.nodeSize },
  };
}

export interface NodeRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

// 記号の矩形。セルの中央に配置する。
export function getNodeRect(node: FlowNode, layout: FlowLayout): NodeRect {
  const { width, height } = layout.nodeSize[node.kind];
  const cellX = PADDING + node.col * (layout.cellWidth + layout.colGap);
  const cellY = PADDING + node.row * (layout.cellHeight + layout.rowGap);
  return {
    x: cellX + (layout.cellWidth - width) / 2,
    y: cellY + (layout.cellHeight - height) / 2,
    width,
    height,
  };
}

// 記号の各辺の中点（線の出入り口）。判断記号（ひし形）では、そのまま4つの角になる。
export function getAnchor(rect: NodeRect, side: FlowSide): Point {
  switch (side) {
    case 'top':
      return { x: rect.x + rect.width / 2, y: rect.y };
    case 'bottom':
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height };
    case 'left':
      return { x: rect.x, y: rect.y + rect.height / 2 };
    case 'right':
      return { x: rect.x + rect.width, y: rect.y + rect.height / 2 };
  }
}

// 図全体の大きさ。
export function getChartSize(nodes: FlowNode[], layout: FlowLayout): { width: number; height: number } {
  const maxRow = Math.max(0, ...nodes.map((node) => node.row));
  const maxCol = Math.max(0, ...nodes.map((node) => node.col));
  return {
    width: PADDING * 2 + (maxCol + 1) * layout.cellWidth + maxCol * layout.colGap,
    height: PADDING * 2 + (maxRow + 1) * layout.cellHeight + maxRow * layout.rowGap,
  };
}
