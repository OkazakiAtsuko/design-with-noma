import { useId, type ReactNode } from 'react';
import { getEdgePath } from './edgePath';
import { getAnchor, getChartSize, getNodeRect, resolveLayout } from './layout';
import type { FlowChartDefinition, FlowEdge, FlowNode } from './types';
import './FlowChart.css';

interface FlowChartProps {
  chart: FlowChartDefinition;
  // 記号の中身。固定の文字やドロップ先など、ミニワークごとに異なるものを描画する
  renderNode: (node: FlowNode) => ReactNode;
  className?: string;
  // 強調表示する記号・矢印（図の動きを再現するアニメーションで、今いる場所を示す。2-8）
  highlightedNodeId?: string;
  highlightedEdge?: Pick<FlowEdge, 'from' | 'to'>;
}

// フローチャート系ミニワーク共通の描画部品。記号（端子・処理・判断）の枠と矢印のみを描き、
// 操作（ドラッグ&ドロップ等）は持たない。記号はHTML、矢印は重ねたSVGで描画する。
export function FlowChart({ chart, renderNode, className, highlightedNodeId, highlightedEdge }: FlowChartProps) {
  const markerId = `flowchart-arrow-${useId()}`;
  const activeMarkerId = `${markerId}-active`;
  const layout = resolveLayout(chart.layout);
  const size = getChartSize(chart.nodes, layout);
  const rectById = new Map(chart.nodes.map((node) => [node.id, getNodeRect(node, layout)]));

  return (
    <div
      className={['flowchart', className].filter(Boolean).join(' ')}
      style={{ width: size.width, height: size.height }}
    >
      <svg className="flowchart__edges" width={size.width} height={size.height} aria-hidden="true">
        <defs>
          <marker id={markerId} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
            <path className="flowchart__arrowhead" d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
          <marker id={activeMarkerId} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path className="flowchart__arrowhead flowchart__arrowhead--active" d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {chart.edges.map((edge) => {
          const fromSide = edge.fromSide ?? 'bottom';
          const toSide = edge.toSide ?? 'top';
          const { d, labelPosition, labelAnchor } = getEdgePath(
            getAnchor(rectById.get(edge.from)!, fromSide),
            fromSide,
            getAnchor(rectById.get(edge.to)!, toSide),
            toSide,
          );
          const active = highlightedEdge?.from === edge.from && highlightedEdge.to === edge.to;
          return (
            <g key={`${edge.from}->${edge.to}`}>
              <path
                className={['flowchart__edge', active && 'flowchart__edge--active'].filter(Boolean).join(' ')}
                d={d}
                markerEnd={`url(#${active ? activeMarkerId : markerId})`}
              />
              {edge.label && (
                <text
                  className="flowchart__edge-label"
                  x={labelPosition.x}
                  y={labelPosition.y}
                  textAnchor={labelAnchor}
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {chart.nodes.map((node) => {
        const rect = rectById.get(node.id)!;
        return (
          <div
            key={node.id}
            className={[
              'flowchart__node',
              `flowchart__node--${node.kind}`,
              node.id === highlightedNodeId && 'flowchart__node--active',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }}
          >
            {/* ひし形は枠線付きのCSSでは描けないため、SVGで描いて中身の背面に置く */}
            {node.kind === 'decision' && (
              <svg className="flowchart__decision-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="50,1 99,50 50,99 1,50" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <div className="flowchart__node-content">{renderNode(node)}</div>
          </div>
        );
      })}
    </div>
  );
}
