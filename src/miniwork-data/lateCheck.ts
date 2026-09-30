import type { ResultTableColumn, ResultTableRow } from '../pages/miniwork/ResultTable';

// ミニワーク4-1「"正しくない"の言語化」のデータ（原本: docs/ミニワークの集約.md 4-1）。
// 題材の遅刻判定機能は「出勤時刻が9:00より後なら遅刻」と全員一律で判定している。

export const LATE_CHECK_RULE = '出勤時刻が9:00より後なら「遅刻」と、全員一律で判定している';

export const LATE_CHECK_COLUMNS: ResultTableColumn[] = [
  { key: 'name', label: '社員' },
  { key: 'approved', label: '承認された出勤時刻' },
  { key: 'clockIn', label: '打刻時刻' },
  { key: 'result', label: '判定' },
];

export const LATE_CHECK_ROWS: ResultTableRow[] = [
  { id: 'a', cells: { name: 'Aさん', approved: '9:00', clockIn: '8:50', result: '遅刻なし' } },
  { id: 'b', cells: { name: 'Bさん', approved: '9:00', clockIn: '9:10', result: '遅刻' } },
  {
    id: 'c',
    cells: { name: 'Cさん', approved: '10:00（時差出勤）', clockIn: '9:55', result: '遅刻' },
    highlightOnReveal: true,
  },
];

export const LATE_CHECK_REVEAL_NOTE =
  'Cさんに注目：承認された出勤時刻（10:00）より前に来ているのに「遅刻」になっている';

export const LATE_CHECK_MODEL_ANSWER =
  '判定処理そのものはエラーなく実行されており(9:00より後かどうかを正しく比較できている)、プログラムとしては"動いている"。しかし、時差出勤(フレックス)で個別に承認された出勤時刻を考慮せず、全員一律で"9:00"とだけ比較しているため、本来遅刻ではない社員を遅刻と判定したり、逆に見逃したりする可能性がある。つまり、"実行結果が意図と一致していない"という意味で"正しくない"。';
