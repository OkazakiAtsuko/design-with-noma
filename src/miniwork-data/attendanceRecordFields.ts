// 3-3「出勤記録の項目を洗い出そう！」で、野間がメモに書き出した「出勤の記録1件分に必要な項目」の候補。
// 必要な4項目（required: true）は3-4「出勤記録のテーブル決定版！」でも使うため、
// ミニワーク横断の共通データとしてここに定義する（原本: docs/ミニワークの集約.md 3-3）。
// 3-4で新しく出てくる項目は、3-4の実装時にここへ足す。
export type AttendanceRecordFieldId =
  | 'employee-name'
  | 'date'
  | 'clock-in-time'
  | 'clock-out-time'
  | 'weather'
  | 'commute'
  | 'mood'
  | 'phone-number';

export interface AttendanceRecordFieldCandidate {
  id: AttendanceRecordFieldId;
  name: string; // 項目名
  required: boolean; // 出勤の記録1件分に必要か（3-3の正解）
  explanation: string; // 3-3の解説
}

export const ATTENDANCE_RECORD_FIELD_CANDIDATES: AttendanceRecordFieldCandidate[] = [
  { id: 'employee-name', name: '社員名', required: true, explanation: '誰の記録か分からないと困る' },
  { id: 'date', name: '日付', required: true, explanation: 'いつの記録か分からないと困る' },
  { id: 'clock-in-time', name: '出勤時刻', required: true, explanation: '記録の中心となる情報' },
  { id: 'clock-out-time', name: '退勤時刻', required: true, explanation: '記録の中心となる情報' },
  { id: 'weather', name: 'その日の天気', required: false, explanation: '出勤の記録とは関係がない' },
  { id: 'commute', name: '通勤手段', required: false, explanation: '出勤したかどうかの記録には関係がない' },
  { id: 'mood', name: 'その日の気分', required: false, explanation: '個人の感想で、記録として管理するものではない' },
  {
    id: 'phone-number',
    name: '社員の電話番号',
    required: false,
    explanation: '社員についての情報で、出勤の記録ではない',
  },
];
