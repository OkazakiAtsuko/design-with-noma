// フローチャート描画部品（FlowChart）の図の定義。
// 記号の中身（固定の文字・ドロップ先など）はここでは持たず、呼び出し側のミニワークが
// renderNodeで描画する。これにより描画部品はドラッグ&ドロップ等の操作を一切知らずに済む。
//
// 対応済み：直線のフロー（2-3）、判断記号からの分岐と合流（2-4）。
// 今後の拡張の想定：2-7/2-8のループは、toSideを指定した「上へ戻る」線の経路をedgePath.tsに追加する。
export type FlowNodeKind = 'terminal' | 'process' | 'decision';

export type FlowSide = 'top' | 'bottom' | 'left' | 'right';

export interface FlowNode {
  id: string;
  kind: FlowNodeKind;
  row: number; // 縦の位置（0始まり）
  col: number; // 横の位置（0始まり）。分岐で横に並べるときに使う
  label?: string; // 固定で表示する文字（「開始」「終了」など）。ない記号は学習者が中身を埋める記号として扱う
}

export interface FlowEdge {
  from: string; // FlowNode.id
  to: string; // FlowNode.id
  fromSide?: FlowSide; // 省略時は'bottom'
  toSide?: FlowSide; // 省略時は'top'
  label?: string; // 線に添える条件ラベル（「はい」「いいえ」など）
}

// 図の大きさの設定。記号はセル（cellWidth×cellHeight）の中央に、種類ごとの大きさ（nodeSize）で置く。
export interface FlowLayout {
  cellWidth: number;
  cellHeight: number;
  rowGap: number;
  colGap: number;
  nodeSize: Record<FlowNodeKind, { width: number; height: number }>;
}

// 図ごとに上書きしたい値だけを指定する（省略した値はDEFAULT_FLOW_LAYOUTになる）。
export type FlowLayoutOverrides = Partial<Omit<FlowLayout, 'nodeSize'>> & {
  nodeSize?: Partial<FlowLayout['nodeSize']>;
};

export interface FlowChartDefinition {
  nodes: FlowNode[];
  edges: FlowEdge[];
  layout?: FlowLayoutOverrides;
}
