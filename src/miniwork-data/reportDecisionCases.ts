import type { JudgeChoice, JudgeItem } from '../pages/miniwork/judgement';

// ミニワーク5-4「報告すべき？」のデータ（原本: docs/ミニワークの集約.md 5-4）。
// 作業中に起きたさまざまな出来事を、すぐに報告すべきか、様子見でよいかを判断する。

export type ReportDecision = 'wait' | 'report-now';

export const REPORT_DECISION_CHOICES: JudgeChoice<ReportDecision>[] = [
  { id: 'wait', label: '様子見でOK' },
  { id: 'report-now', label: '今すぐ伝えるべき' },
];

export const REPORT_DECISION_SUBJECT = '作業中に起きたさまざまな出来事を、すぐに報告すべきか、様子見でよいかを判断する';

export const REPORT_DECISION_HINT = 'その影響は、自分の作業の外に出ている？ 自分だけで解決できる？';

export const REPORT_DECISION_CASES: JudgeItem<ReportDecision>[] = [
  {
    id: 'typo-in-code',
    text: 'コーディング中にタイプミスに気づき、その場ですぐ直した',
    correctAnswer: 'wait',
    explanation: '自分の作業の中だけで完結し、その場で解決している',
  },
  {
    id: 'wrong-production-data',
    text: 'テスト中、本番データに誤った時刻が保存されていることに気づいた',
    correctAnswer: 'report-now',
    explanation: '本番データという"自分の作業の外"に影響が出ている',
  },
  {
    id: 'unknown-delay',
    text: '見積もり0.5日のタスクが1日過ぎても終わらず、原因もはっきりしない',
    correctAnswer: 'report-now',
    explanation: '原因不明のまま(=この先どうなるか自分でも分からない)遅れが出ている',
  },
  {
    id: 'typo-in-document',
    text: '資料の誤字を1つ見つけて、自分ですぐ直した',
    correctAnswer: 'wait',
    explanation: '影響範囲が小さく、その場で解決できている',
  },
  {
    id: 'waiting-for-answer',
    text: '主任からの回答待ちで丸1日返信が無く、締め切りが明日に迫っている',
    correctAnswer: 'report-now',
    explanation: '締め切りという"自分の作業の外"の要因が絡み、自分だけでは解決できない',
  },
  {
    id: 'comment-style',
    text: 'コードのコメントの書き方に迷ったが、自分の判断で決めて進めた',
    correctAnswer: 'wait',
    explanation: '影響範囲が小さく、自己判断の範囲内で進められる',
  },
];

export const REPORT_DECISION_SUMMARY =
  '今すぐ伝えるべきなのは、影響が自分の作業の外に出ているとき、\nまたは自分だけでは解決できないときです。\nそして、伝えるべきか迷ったときは、伝えるほうを選びましょう。\n早く伝えるほど、まわりも早く手を打つことができます';
