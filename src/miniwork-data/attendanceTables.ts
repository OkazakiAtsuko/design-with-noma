import { ATTENDANCE_RECORD_FIELD_CANDIDATES, type AttendanceRecordFieldId } from './attendanceRecordFields';

// 出勤管理のデータを整理する2つの棚（テーブル）「社員棚」「出勤記録棚」の定義
// （原本: docs/ミニワークの集約.md 3-4の回答）。3-4「出勤記録のテーブル決定版！」で使い、
// 3-5・3-6でも同じ棚を使う想定のため、ミニワーク横断の共通データとしてここに定義する。
// 「社員ID」は両方の棚にあり、2つの棚をつなぐ鍵になる。
// 出勤記録棚の「位置情報」は3-6で追加する項目（addedAfterReview）で、3-6より後のミニワークでは
// fieldsをそのまま使えば含まれる。
export type AttendanceTableId = 'employee-table' | 'attendance-table';

export interface AttendanceTableField {
  id: string;
  name: string; // 項目名
  description: string; // 内容
  explanation: string; // 3-4の解説（なぜこの棚に入るか）
  // 最初の設計（3-4・3-5の時点）では抜けていて、3-5で3点セットを見比べて抜けに気づき、
  // 3-6で追加した項目（位置情報）。3-4・3-5ではinitialFieldsで除いて使う
  addedAfterReview?: boolean;
}

export interface AttendanceTable {
  id: AttendanceTableId;
  name: string;
  fields: AttendanceTableField[];
}

// 3-3で洗い出した項目は、項目名を3-3の共通データから取る
const candidateName = (id: AttendanceRecordFieldId) =>
  ATTENDANCE_RECORD_FIELD_CANDIDATES.find((field) => field.id === id)!.name;

export const ATTENDANCE_TABLES: AttendanceTable[] = [
  {
    id: 'employee-table',
    name: '社員棚',
    fields: [
      {
        id: 'employee-id',
        name: '社員ID',
        description: '社員を区別するための番号',
        explanation: '同じ名前の社員がいても区別できる番号。出勤記録棚とつなぐための鍵になる',
      },
      {
        id: 'employee-name',
        name: candidateName('employee-name'),
        description: '名前',
        explanation:
          '社員についての情報なので社員棚へ。出勤記録に毎回書くと、名前が変わったときにすべての記録を直す必要が出てしまう',
      },
      {
        id: 'department',
        name: '所属部署',
        description: 'どの部署か',
        explanation: '社員についての情報',
      },
      {
        id: 'manager',
        name: '上長',
        description: '誰の承認・報告先か',
        explanation: '承認や報告の相手。社員についての情報（1-5の経理部の「上長承認」の要望にもつながる）',
      },
    ],
  },
  {
    id: 'attendance-table',
    name: '出勤記録棚',
    fields: [
      {
        id: 'employee-id',
        name: '社員ID',
        description: 'どの社員の記録か(社員棚と紐づける)',
        explanation: 'どの社員の記録かを示す。名前の代わりにIDを書くことで、社員棚とつながる',
      },
      { id: 'date', name: candidateName('date'), description: 'いつの記録か', explanation: 'いつの記録か' },
      {
        id: 'clock-in-time',
        name: candidateName('clock-in-time'),
        description: '出勤した時刻',
        explanation: '出勤した時刻',
      },
      {
        id: 'clock-out-time',
        name: candidateName('clock-out-time'),
        description: '退勤した時刻',
        explanation: '退勤した時刻',
      },
      {
        id: 'recorder',
        name: '記入者',
        description: '本人か主任か',
        explanation: '本人が書いたか、主任が書いたか（2-6の「出勤簿を忘れたとき」にもつながる）',
      },
      {
        id: 'location',
        name: '位置情報',
        description: '打刻した場所（緯度・経度など）',
        explanation: '機能で位置情報を保存しているため、記録する項目が必要',
        addedAfterReview: true,
      },
    ],
  },
];

// 最初の設計（3-4・3-5の時点）の項目だけを返す（3-6で追加した位置情報を除く）
export function initialFields(table: AttendanceTable): AttendanceTableField[] {
  return table.fields.filter((field) => !field.addedAfterReview);
}
