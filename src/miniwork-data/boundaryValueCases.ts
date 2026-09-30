import type { BoundaryPoint, BoundaryZone } from '../pages/miniwork/BoundaryNumberLine';
import type { JudgeChoice, JudgeItem } from '../pages/miniwork/judgement';

// ミニワーク4-4「この値、正常系？境界値？」のデータ（原本: docs/ミニワークの集約.md 4-4）。
// テストで使う値が、正常系（基準から離れた普通の値）か境界値（基準のギリギリを狙った値）かを判断する。

export type BoundaryValueKind = 'normal' | 'boundary';

export const BOUNDARY_VALUE_CHOICES: JudgeChoice<BoundaryValueKind>[] = [
  { id: 'normal', label: '正常系' },
  { id: 'boundary', label: '境界値' },
];

export const BOUNDARY_VALUE_CASES: JudgeItem<BoundaryValueKind>[] = [
  {
    id: 'clock-in-0830',
    text: '出勤時刻が8:30',
    correctAnswer: 'normal',
    explanation: '9:00という基準から余裕がある値。境界を狙った値ではない',
  },
  {
    id: 'clock-in-0859',
    text: '出勤時刻が8:59',
    correctAnswer: 'boundary',
    explanation: '基準の"一歩手前"。ギリギリセーフになるかを狙った値',
  },
  {
    id: 'clock-in-0900',
    text: '出勤時刻が9:00ちょうど',
    correctAnswer: 'boundary',
    explanation: '基準の値そのもの。3点セットの真ん中',
  },
  {
    id: 'clock-in-0901',
    text: '出勤時刻が9:01',
    correctAnswer: 'boundary',
    explanation: '基準の"一歩あと"。ギリギリアウトになるかを狙った値',
  },
  {
    id: 'overtime-45h',
    text: '残業時間が45時間ちょうど',
    correctAnswer: 'boundary',
    explanation: 'アラートの基準そのものの値',
  },
  {
    id: 'overtime-20h',
    text: '残業時間が20時間',
    correctAnswer: 'normal',
    explanation: '基準から大きく離れており、境界を狙った値ではない',
  },
];

// 答え合わせ後に表示する、遅刻判定の3点セットの図
export const LATE_CHECK_BOUNDARY_ZONES: Record<BoundaryZone, string> = {
  below: '遅刻ではない',
  above: '遅刻',
};

export const LATE_CHECK_BOUNDARY_POINTS: BoundaryPoint[] = [
  { value: '8:59', role: '一歩手前', zone: 'below' },
  { value: '9:00', role: '基準ちょうど', zone: 'below', isBase: true },
  { value: '9:01', role: '一歩あと', zone: 'above' },
];

export const BOUNDARY_VALUE_SET_CAPTION = '境界値は、基準の一歩手前・ちょうど・一歩あとの3点をセットでテストします';
