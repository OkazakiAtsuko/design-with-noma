import type { Point } from './layout';
import type { FlowSide } from './types';

export interface EdgeGeometry {
  d: string; // SVGのpathのd属性
  labelPosition: Point;
  labelAnchor: 'start' | 'middle' | 'end'; // SVGのtext-anchor
}

const LABEL_OFFSET = 8;
const MERGE_OFFSET = 20; // 列の違う記号へ下りる線を、行き先の記号の何px上で折るか
const LOOP_OFFSET = 28; // ループの線を、記号の外側へ何px離して通すか

// 線の経路と、ラベルを置く位置を計算する。対応している向き：
// - 下の辺 → 上の辺：同じ列ならまっすぐ下ろす。列が違えば行き先の記号の少し上で折れ曲がる
//   （2-3の直線、2-4・2-6の合流）。行き先の直前で折るのは、何行上から来た線でも
//   合流の横線が同じ高さにそろうようにするため
// - 左右の辺 → 上の辺：横に出てから下へ折れる（2-4の判断記号からの分岐）
// - 左の辺 → 左の辺、右の辺 → 右の辺：外側を回って戻る（2-8のループ）
// 新しい形の線が必要になったら、ここにfromSide/toSideの組み合わせごとの経路を追加する。
export function getEdgePath(from: Point, fromSide: FlowSide, to: Point, toSide: FlowSide): EdgeGeometry {
  if (fromSide === 'bottom' && toSide === 'top') {
    if (from.x === to.x) {
      return {
        d: `M ${from.x} ${from.y} L ${to.x} ${to.y}`,
        labelPosition: { x: from.x + LABEL_OFFSET, y: (from.y + to.y) / 2 },
        labelAnchor: 'start',
      };
    }
    const bendY = to.y - Math.min(MERGE_OFFSET, (to.y - from.y) / 2);
    return {
      d: `M ${from.x} ${from.y} L ${from.x} ${bendY} L ${to.x} ${bendY} L ${to.x} ${to.y}`,
      labelPosition: { x: (from.x + to.x) / 2, y: bendY - LABEL_OFFSET },
      labelAnchor: 'middle',
    };
  }

  if ((fromSide === 'left' || fromSide === 'right') && toSide === 'top') {
    // ラベルは線の出口の近く、横線の上に置く（左に出る線は右揃え、右に出る線は左揃え）
    const direction = fromSide === 'left' ? -1 : 1;
    return {
      d: `M ${from.x} ${from.y} L ${to.x} ${from.y} L ${to.x} ${to.y}`,
      labelPosition: { x: from.x + direction * LABEL_OFFSET, y: from.y - LABEL_OFFSET * 1.5 },
      labelAnchor: fromSide === 'left' ? 'end' : 'start',
    };
  }

  if ((fromSide === 'left' || fromSide === 'right') && toSide === fromSide) {
    // ループ（2-8）：記号の外側へ横に出て、縦に移動し、行き先の記号へ同じ側の辺から入る「コの字」の線。
    // 線が記号の外側を通るため、図の定義側で記号の幅をセル幅より狭くして余白を作っておくこと
    const direction = fromSide === 'left' ? -1 : 1;
    const outerX =
      fromSide === 'left' ? Math.min(from.x, to.x) - LOOP_OFFSET : Math.max(from.x, to.x) + LOOP_OFFSET;
    return {
      d: `M ${from.x} ${from.y} L ${outerX} ${from.y} L ${outerX} ${to.y} L ${to.x} ${to.y}`,
      labelPosition: { x: from.x + direction * LABEL_OFFSET, y: from.y - LABEL_OFFSET * 1.5 },
      labelAnchor: fromSide === 'left' ? 'end' : 'start',
    };
  }

  throw new Error(`未対応の線の向きです: ${fromSide} → ${toSide}`);
}
