// 2-7「全員分を確認するのって……」（端子と処理だけで書く）と、2-8「ループさせてみよう！」
// （判断記号を使ったループで書き直す）で共有する題材「主任が全員分の出勤簿をチェックする」
// （原本: docs/ミニワークの集約.md 2-7・2-8）。
export const ATTENDANCE_CHECK_EMPLOYEE_COUNT = 15;

// n人目をチェックする処理の文言（2-7のカード）
export function attendanceCheckStepText(n: number): string {
  return `${n}人目をチェックする`;
}

// ループで繰り返す処理と、ループの終わりの条件（2-8のカード。文言は正解の図に合わせる）
export const ATTENDANCE_CHECK_LOOP_STEP_TEXT = '出勤簿を1人分確認する';
export const ATTENDANCE_CHECK_LOOP_CONDITION_TEXT = '全員分チェックしたか？';
