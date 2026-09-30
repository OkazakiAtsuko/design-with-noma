import type { JudgeChoice, JudgeItem } from '../pages/miniwork/judgement';
import type { StepFlowStep } from '../pages/miniwork/StepFlow';

// ミニワーク4-3「これは正常系？イレギュラー？」のデータ（原本: docs/ミニワークの集約.md 4-3）。
// 修正申請機能のさまざまな状況が、正常系（想定どおりの基本ルート）かイレギュラー（それ以外）かを判断する。

export type CorrectionRequestPath = 'normal' | 'irregular';

export const CORRECTION_REQUEST_PATH_CHOICES: JudgeChoice<CorrectionRequestPath>[] = [
  { id: 'normal', label: '正常系' },
  { id: 'irregular', label: 'イレギュラー' },
];

// 題材：修正申請機能の基本の流れ
export const CORRECTION_REQUEST_BASIC_FLOW: StepFlowStep[] = [
  { actor: '現場作業員', action: '理由を選んで修正申請する' },
  { actor: '主任', action: '内容を確認して承認する' },
];

export const CORRECTION_REQUEST_CASES: JudgeItem<CorrectionRequestPath>[] = [
  {
    id: 'approved',
    text: '現場作業員が正しい理由を選んで修正申請し、主任がすぐに承認する',
    correctAnswer: 'normal',
    explanation: '想定通りに最初から最後まで進む基本ルート',
  },
  {
    id: 'rejected',
    text: '主任が内容を確認して、申請を却下する',
    correctAnswer: 'irregular',
    explanation: '「承認される」以外に「却下される」道もある',
  },
  {
    id: 'double-submit',
    text: '同じ申請ボタンを誤って2回連続で押してしまい、同じ内容の申請が2件登録される',
    correctAnswer: 'irregular',
    explanation: 'ユーザーの操作ミスによる二重送信',
  },
  {
    id: 'future-date',
    text: 'まだ来ていない未来の日付を指定して、修正申請を送信する',
    correctAnswer: 'irregular',
    explanation: '本来ありえない入力値',
  },
  {
    id: 'withdrawn',
    text: '承認される前に、申請した本人が申請を取り消す',
    correctAnswer: 'irregular',
    explanation: '「途中でやめる」という分岐',
  },
  {
    id: 'empty-comment',
    text: '理由をプルダウンから選び、任意項目のコメント欄は空欄のまま送信する',
    correctAnswer: 'normal',
    explanation: '任意入力欄が空でも仕様通りの想定内の使われ方',
    explanationTag: 'ひっかけ問題',
  },
];
