// 2-5「出勤時のフローチャートを書いてみよう」で使う、出勤管理の業務の手順データ。
// 2-6（出勤簿を忘れた場合の分岐を追加する）でも同じ手順を使う想定のため、
// ミニワーク横断の共通データとしてここに定義する（原本: docs/ミニワークの集約.md 2-5の回答）。
// 配列の並び順がそのまま正しい順番。
export type AttendanceStepId = 'write-clock-in' | 'work' | 'write-clock-out';

export interface AttendanceStep {
  id: AttendanceStepId;
  text: string; // 手順の文面
}

export const ATTENDANCE_STEPS: AttendanceStep[] = [
  { id: 'write-clock-in', text: '出勤簿に出勤時刻を書く' },
  { id: 'work', text: '仕事をする' },
  { id: 'write-clock-out', text: '出勤簿に退勤時刻を書く' },
];

// 2-6「フローチャートを書き直してみよう」で、上の流れに追加する「出勤簿を忘れた場合」の
// 判断と処理（2-6の空欄に入るカード）。ストーリー（2-3話）で現場から聞いた内容。
export const ATTENDANCE_FORGOT_DECISION = {
  id: 'brought-attendance-book',
  text: '出勤簿を持ってきたか？',
} as const;

// 「いいえ」（忘れた場合）の流れで、配列の並び順がそのまま正しい順番。
export const ATTENDANCE_FORGOT_STEPS = [
  { id: 'report-to-chief', text: '主任に口頭で報告する' },
  { id: 'chief-writes', text: '主任が代わりに記入する' },
] as const;
