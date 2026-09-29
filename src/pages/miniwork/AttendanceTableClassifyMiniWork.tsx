import { ATTENDANCE_TABLES, initialFields } from '../../miniwork-data/attendanceTables';
import { ZoneClassifyMiniWork, type ClassifyCard, type ClassifyZone } from './ZoneClassifyMiniWork';

// ミニワーク3-4「出勤記録のテーブル決定版！」
// 3-3で洗い出した項目に新しい項目を加えて、「社員棚」「出勤記録棚」の2つに整理する
// （原本: docs/ミニワークの集約.md 3-4）。「社員ID」は両方の棚に1枚ずつ入るため、カードが2枚ある。
const EMPLOYEE_ID_GROUP = 'employee-id';

const ZONES: ClassifyZone[] = ATTENDANCE_TABLES.map((table) => ({ id: table.id, label: table.name }));

// 2枚の「社員ID」は見た目を同じにするため、内容はどちらも社員棚の「社員を区別するための番号」にそろえる
// （どの棚に入るかの違いは、答え合わせ後の解説で伝える）
const EMPLOYEE_ID_TEXT = ATTENDANCE_TABLES[0].fields.find((field) => field.id === 'employee-id')!.description;

const CARDS: ClassifyCard[] = ATTENDANCE_TABLES.flatMap((table) =>
  // 3-6で追加する位置情報は含めない（最初の設計の項目だけを使う）
  initialFields(table).map((field) => {
    const isEmployeeId = field.id === 'employee-id';
    return {
      // 社員IDは両方の棚にあるため、カードのidは棚ごとに分ける
      id: `${table.id}-${field.id}`,
      title: field.name,
      text: isEmployeeId ? EMPLOYEE_ID_TEXT : field.description,
      correctZoneId: table.id,
      explanation: field.explanation,
      interchangeableGroup: isEmployeeId ? EMPLOYEE_ID_GROUP : undefined,
    };
  }),
);

interface AttendanceTableClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function AttendanceTableClassifyMiniWork({ itemKey, onComplete }: AttendanceTableClassifyMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="出勤記録のテーブル決定版！"
      question="項目を『社員棚』と『出勤記録棚』に整理しよう"
      hint="同じカードが2枚あるものもあるよ"
      zones={ZONES}
      cards={CARDS}
      cardLabel="項目カード"
      shuffleCards
      zoneLayout="table"
      link={{ group: EMPLOYEE_ID_GROUP, label: '社員IDでつながる' }}
    />
  );
}
