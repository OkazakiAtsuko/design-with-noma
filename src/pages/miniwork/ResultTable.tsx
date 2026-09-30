import './ResultTable.css';

// 機能の実行結果を一覧表で見せるための共通部品（4-1の遅刻判定）。
// 列の定義と行データを受け取って描くだけなので、ミニワークごとにデータを差し替えて使う。
// revealed（完了後）になったら、highlightOnRevealを付けた行を強調する。

export interface ResultTableColumn {
  key: string;
  label: string;
}

export interface ResultTableRow {
  id: string;
  cells: Record<string, string>; // 列のkey → 表示する文字
  highlightOnReveal?: boolean; // 完了後に強調する行
}

interface ResultTableProps {
  caption?: string;
  columns: ResultTableColumn[];
  rows: ResultTableRow[];
  revealed: boolean;
  revealNote?: string; // 完了後に表の下に出す一言（強調した行の意味を色以外でも伝える）
}

export function ResultTable({ caption, columns, rows, revealed, revealNote }: ResultTableProps) {
  return (
    <div className="result-table">
      <table className="result-table__table">
        {caption && <caption className="result-table__caption">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className={revealed && row.highlightOnReveal ? 'result-table__row--highlighted' : undefined}
            >
              {columns.map((column) => (
                <td key={column.key}>{row.cells[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {revealed && revealNote && <p className="result-table__note">{revealNote}</p>}
    </div>
  );
}
