import { ATTENDANCE_TABLES, initialFields } from '../../miniwork-data/attendanceTables';
import { OFFLINE_CLOCK_IN_FEATURES, type OfflineClockInFeatureId } from '../../miniwork-data/offlineClockInFeatures';
import { ZoneClassifyMiniWork, type ClassifyCard, type ClassifyZone } from './ZoneClassifyMiniWork';

// ミニワーク3-5「3点セットで設計しよう！」
// 「出勤打刻」の設計を、画面・機能・データの3つに仕分ける（原本: docs/ミニワークの集約.md 3-5）。
// データは3-4の「出勤記録棚」の項目をそのまま使う。ここには「位置情報」が含まれていないが、
// 次の3-6で「出勤記録棚に位置情報が抜けていた」と気づかせるため、意図的にそのままにしている。
type TriadZoneId = 'screen' | 'feature' | 'data';

const ZONES: (ClassifyZone & { id: TriadZoneId })[] = [
  { id: 'screen', label: '画面' },
  { id: 'feature', label: '機能' },
  { id: 'data', label: 'データ' },
];

const SCREEN_CARDS: ClassifyCard[] = [
  {
    id: 'current-time-display',
    text: '現在時刻表示',
    correctZoneId: 'screen',
    explanation: '今の時刻を見せるために、画面に置かれる部品なので画面',
  },
  {
    id: 'employee-name-display',
    text: '社員名表示',
    correctZoneId: 'screen',
    explanation: '社員名そのものはデータ（社員棚）だけれど、ここでは画面に表示する部品なので画面',
  },
  {
    id: 'clock-in-button',
    text: '「出勤」ボタン',
    correctZoneId: 'screen',
    explanation: '利用者が見て押す、画面に置かれる部品なので画面',
  },
  {
    id: 'clock-out-button',
    text: '「退勤」ボタン',
    correctZoneId: 'screen',
    explanation: '利用者が見て押す、画面に置かれる部品なので画面',
  },
  {
    id: 'connection-indicator',
    text: '通信状況インジケーター',
    correctZoneId: 'screen',
    explanation: '画面に置かれている部品そのものなので画面',
  },
];

const FEATURE_EXPLANATIONS: Record<OfflineClockInFeatureId, string> = {
  'save-locally': '打刻した内容を端末に保存するという動きなので機能',
  'show-offline-status':
    '画面に何かが出るけれど、「状況に応じて表示を切り替える」という動きなので機能',
  'auto-send': '通信が戻ったことに気づいて送信するという動きなので機能',
};

// データのカードは、3-4の出勤記録棚の項目から作る
const DATA_EXPLANATIONS: Record<string, string> = {
  'employee-id': 'どの社員の打刻かを記録する項目なのでデータ',
  date: 'いつの打刻かを記録する項目なのでデータ',
  'clock-in-time': '出勤した時刻を記録する項目なのでデータ',
  'clock-out-time': '退勤した時刻を記録する項目なのでデータ',
  recorder: '誰が書いた記録かを記録する項目なのでデータ',
};

const ATTENDANCE_TABLE = ATTENDANCE_TABLES.find((table) => table.id === 'attendance-table')!;

const CARDS: ClassifyCard[] = [
  ...SCREEN_CARDS,
  ...OFFLINE_CLOCK_IN_FEATURES.map((feature) => ({
    id: feature.id,
    text: feature.text,
    correctZoneId: 'feature',
    explanation: FEATURE_EXPLANATIONS[feature.id],
  })),
  // 位置情報は含めない（次の3-6で抜けに気づかせるため、最初の設計の項目だけを使う）
  ...initialFields(ATTENDANCE_TABLE).map((field) => ({
    id: `data-${field.id}`,
    text: field.name,
    correctZoneId: 'data',
    explanation: DATA_EXPLANATIONS[field.id],
  })),
];

interface DesignTriadClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function DesignTriadClassifyMiniWork({ itemKey, onComplete }: DesignTriadClassifyMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="3点セットで設計しよう！"
      question="カードを、「画面」「機能」「データ」の枠にドラッグして仕分けてみよう"
      subject={{ label: '設計する機能', text: '出勤打刻' }}
      hint="何が見える？ 何をする？ 何を記録する？"
      zones={ZONES}
      cards={CARDS}
      cardLabel="カード"
      shuffleCards
      cardSize="compact"
      explanation={'画面＝何が見えるか（部品）\n機能＝何をするか（動き）\nデータ＝何を記録するか'}
    />
  );
}
