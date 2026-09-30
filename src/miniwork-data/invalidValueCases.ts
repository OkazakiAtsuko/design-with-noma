import type { JudgeChoice, JudgeItem } from '../pages/miniwork/judgement';
import type { TestKind, TestKindScope } from '../pages/miniwork/TestKindSummary';

// ミニワーク4-5「これは境界値？異常系？」のデータ（原本: docs/ミニワークの集約.md 4-5）。
// テストの状況が、境界値（有効な値のギリギリ）か異常系（そもそも無効な値や想定外の状況）かを判断する。

export type InvalidValueKind = 'boundary' | 'abnormal';

export const INVALID_VALUE_CHOICES: JudgeChoice<InvalidValueKind>[] = [
  { id: 'boundary', label: '境界値' },
  { id: 'abnormal', label: '異常系' },
];

export const INVALID_VALUE_CASES: JudgeItem<InvalidValueKind>[] = [
  {
    id: 'clock-in-0900',
    text: '出勤時刻が9:00ちょうど',
    correctAnswer: 'boundary',
    explanation: '有効な値のギリギリのライン',
  },
  {
    id: 'clock-in-2500',
    text: '出勤時刻に「25:00」という、実在しない時刻が入力される',
    correctAnswer: 'abnormal',
    explanation: 'そもそも存在しない無効な値',
  },
  {
    id: 'feb-30',
    text: '修正申請の対象日に「2月30日」を指定する',
    correctAnswer: 'abnormal',
    explanation: '存在しない日付',
  },
  {
    id: 'overtime-45h',
    text: '残業時間が45時間ちょうど',
    correctAnswer: 'boundary',
    explanation: '基準ちょうどの境界値',
  },
  {
    id: 'offline-submit',
    text: '通信が途中で切れた状態で、申請ボタンを押す',
    correctAnswer: 'abnormal',
    explanation: '想定外のシステム状況',
  },
  {
    id: 'unauthorized-approve',
    text: '主任権限を持たない一般社員が、承認操作をしようとする',
    correctAnswer: 'abnormal',
    explanation: '権限外の操作という異常系',
  },
];

// 答え合わせ後に表示する、4章で学んだテストの種類のまとめ図
export const TEST_KIND_SCOPES: Record<TestKindScope, string> = {
  valid: '有効な値・想定内',
  invalid: '無効な値・想定外',
};

export const TEST_KINDS: TestKind[] = [
  {
    name: '正常系',
    description: '想定どおりに進む基本の流れ・普通の値',
    examples: '8:30に出勤',
    scope: 'valid',
  },
  {
    name: '境界値',
    description: '基準のギリギリの値',
    examples: '8:59・9:00・9:01',
    scope: 'valid',
  },
  {
    name: '異常系',
    description: 'ありえない値や想定外の状況',
    examples: '25:00、通信切れ、権限のない操作',
    scope: 'invalid',
  },
];

export const TEST_KIND_SUMMARY_CAPTION =
  'テストでは、正常系だけでなく、境界値や異常系も確かめることで、"動く"だけでなく"正しい"システムに近づけます';
