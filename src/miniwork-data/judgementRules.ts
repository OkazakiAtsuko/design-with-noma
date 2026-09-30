// 4章のテスト思考のミニワーク（4-4・4-5）で題材として示す、遅刻判定と残業アラートの判定のルール。

export interface JudgementRule {
  name: string; // 機能名
  rule: string; // 判定のルール
}

export const LATE_AND_OVERTIME_RULES: JudgementRule[] = [
  { name: '遅刻判定', rule: '出勤時刻が9:00より後なら遅刻（9:00ちょうどは遅刻ではない）' },
  { name: '残業アラート', rule: '残業時間が月45時間を超えたらアラート' },
];
