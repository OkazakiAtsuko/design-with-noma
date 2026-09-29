// オフライン打刻の「期待する動作」（1-8の仕様書、src/miniwork-data/specFields.ts）を分解した3つの機能。
// 3-1「機能を書き出そう」の答えにあたる内容で、3-5「3点セットで設計しよう！」の機能のカードとして使う。
export type OfflineClockInFeatureId = 'save-locally' | 'show-offline-status' | 'auto-send';

export interface OfflineClockInFeature {
  id: OfflineClockInFeatureId;
  text: string;
}

export const OFFLINE_CLOCK_IN_FEATURES: OfflineClockInFeature[] = [
  { id: 'save-locally', text: '打刻時刻・位置情報を端末内に一時保存する' },
  { id: 'show-offline-status', text: '「オフライン保存中」と表示する' },
  { id: 'auto-send', text: '通信回復を検知して自動送信する' },
];
