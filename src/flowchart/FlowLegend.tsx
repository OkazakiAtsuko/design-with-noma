import type { FlowNodeKind } from './types';
import './FlowLegend.css';

const LEGEND_ITEMS: Record<FlowNodeKind, { name: string; description: string }> = {
  terminal: { name: '端子', description: '始まりと終わり' },
  process: { name: '処理', description: 'やること' },
  decision: { name: '判断', description: '条件によって道が分かれるところ' },
};

interface FlowLegendProps {
  kinds: FlowNodeKind[]; // 表示する記号（ミニワークで扱う記号だけを、表示したい順に指定する）
}

// フローチャート系ミニワーク共通の「記号の説明」。記号の見本と意味を並べて表示する。
export function FlowLegend({ kinds }: FlowLegendProps) {
  return (
    <dl className="flowchart-legend">
      {kinds.map((kind) => (
        <div key={kind} className="flowchart-legend__row">
          <dt className={`flowchart-legend__symbol flowchart-legend__symbol--${kind}`}>
            {kind === 'decision' && (
              <svg className="flowchart-legend__diamond" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="50,2 98,50 50,98 2,50" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <span className="flowchart-legend__name">{LEGEND_ITEMS[kind].name}</span>
          </dt>
          <dd>{LEGEND_ITEMS[kind].description}</dd>
        </div>
      ))}
    </dl>
  );
}
