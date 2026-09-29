import type { ReactNode, Ref } from 'react';
import './FlowchartSideLayout.css';

interface FlowchartSideLayoutProps {
  chart: ReactNode; // 左側に表示するフローチャート（縦に長い場合はこの枠の中でスクロールする）
  children: ReactNode; // 右側に表示するもの（記号の説明・カード置き場・山札など）
  // フローチャートのスクロール枠。呼び出し側がスクロール位置を動かしたいときに使う（2-7）
  chartScrollRef?: Ref<HTMLDivElement>;
}

// フローチャート系ミニワーク共通の左右2カラムの配置（2-3・2-5・2-7）。
// 左にスクロールできるフローチャート、右に操作用の中身を並べる。
export function FlowchartSideLayout({ chart, children, chartScrollRef }: FlowchartSideLayoutProps) {
  return (
    <div className="flowchart-side-layout">
      <div ref={chartScrollRef} className="flowchart-side-layout__chart">
        {chart}
      </div>
      <div>{children}</div>
    </div>
  );
}
