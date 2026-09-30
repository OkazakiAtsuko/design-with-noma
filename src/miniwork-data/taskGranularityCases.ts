import type { JudgeItem } from '../pages/miniwork/judgement';
import type { GranularityZoneId } from './granularity';

// ミニワーク5-2「ちょうどいい塩梅の粒度、ふたたび」のデータ（原本: docs/ミニワークの集約.md 5-2）。
// 「経理部の残業アラート機能」を作るときのタスクが、ちょうどいい粒度かどうかを判断する。
// 選択肢は3-2と同じ3分類（granularity.tsのGRANULARITY_ZONES）を使う。

export const TASK_GRANULARITY_SUBJECT = '経理部の残業アラート機能を作るときのタスク分け';

export const TASK_GRANULARITY_HINT = '半日くらいで終わって、ほかのタスクと独立して進められるかな？';

export const TASK_GRANULARITY_CASES: JudgeItem<GranularityZoneId>[] = [
  {
    id: 'whole-feature',
    text: '残業アラート機能を作る(1週間)',
    correctAnswer: 'too-coarse',
    explanation: '中身(コーディング・テスト・レビューなど)が全部隠れてしまっている大きな塊',
  },
  {
    id: 'aggregate-overtime',
    text: '1人分の残業時間を集計する処理を書く(0.5日)',
    correctAnswer: 'just-right',
    explanation: '半日で完了する、内容も具体的な作業単位',
  },
  {
    id: 'declare-variable',
    text: '変数を1つ宣言する(5分)',
    correctAnswer: 'too-fine',
    explanation: 'これは"作業の実況"に近く、タスクとして管理する意味がない粒度',
  },
  {
    id: 'notify-manager',
    text: '上長へのアラート通知処理を書く(0.5日)',
    correctAnswer: 'just-right',
    explanation: '半日で完了する、独立して進められる作業',
  },
  {
    id: 'coding-and-test',
    text: 'コーディングとテストをまとめてやる(3日)',
    correctAnswer: 'too-coarse',
    explanation: '「コーディング」と「テスト」は性質が違う作業なので、分けた方が進捗も見えやすい',
  },
  {
    id: 'accounting-review',
    text: '経理部にレビューしてもらう(0.5日)',
    correctAnswer: 'just-right',
    explanation: '半日程度で完了する、独立したタスクとして扱える',
  },
];

export const TASK_GRANULARITY_SUMMARY =
  '3-2では機能を、今回はタスクを、ちょうどいい細かさに分けました。\n粗すぎると中身が見えず、細かすぎると管理する意味がなくなります。\nちょうどいい細かさに分けることで、どこまで進んだかが分かるようになります';
