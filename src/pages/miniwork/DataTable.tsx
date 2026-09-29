import type { ReactNode } from 'react';
import './DataTable.css';

// データの棚（テーブル）を「項目｜内容」の表の見た目で表示するための共通部品（3-4・3-6）。
// 表の外枠（.data-table）と行（.data-table__row）は、ドロップ先・ドラッグできるカードなど
// 呼び出し側の要素にクラスとして付ける。ここでは棚名と見出し行、1行分の中身だけを描く。

interface DataTableHeadingProps {
  label: string; // 棚名（「社員棚」「出勤記録棚」）
}

// 棚名と「項目｜内容」の見出し行
export function DataTableHeading({ label }: DataTableHeadingProps) {
  return (
    <>
      <div className="data-table__label">{label}</div>
      <div className="data-table__header">
        <span>項目</span>
        <span>内容</span>
      </div>
    </>
  );
}

interface DataTableRowContentProps {
  title: ReactNode; // 項目名
  text: ReactNode; // 内容
  trailing?: ReactNode; // 右端に置くもの（○×など）
}

// 1行分の中身（左に項目名、右に内容、右端にtrailing）
export function DataTableRowContent({ title, text, trailing }: DataTableRowContentProps) {
  return (
    <div className="data-table__row-main">
      <span className="data-table__row-title">{title}</span>
      <span className="data-table__row-text">{text}</span>
      {trailing}
    </div>
  );
}
