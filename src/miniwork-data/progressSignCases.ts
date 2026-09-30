import type { JudgeChoice, JudgeItem } from '../pages/miniwork/judgement';

// ミニワーク5-3「それ、遅れてる？」のデータ（原本: docs/ミニワークの集約.md 5-3）。
// チームのメンバーからの進捗報告や状況を見て、「順調」か「遅れの兆候あり」かを判断する。

export type ProgressSign = 'on-track' | 'warning';

export const PROGRESS_SIGN_CHOICES: JudgeChoice<ProgressSign>[] = [
  { id: 'on-track', label: '順調' },
  { id: 'warning', label: '兆候あり' },
];

export const PROGRESS_SIGN_SUBJECT = 'チームのメンバーからの進捗報告や状況を見て、遅れの兆候があるかを判断する';

export const PROGRESS_SIGN_HINT = '報告の言葉だけでなく、かかっている時間や、報告の中身が具体的かどうかも見てみよう';

export const PROGRESS_SIGN_CASES: JudgeItem<ProgressSign>[] = [
  {
    id: 'half-day-almost-done',
    text: 'タスク開始からまだ半日しか経っていない段階で「順調っす、あと少しで終わりそうです」',
    correctAnswer: 'on-track',
    explanation: '見積もりの範囲内の時間で、進み具合に見合った報告になっている',
  },
  {
    id: 'two-days-almost-done',
    text: '見積もり0.5日のタスクなのに、2日経っても「もうすぐ終わります」',
    correctAnswer: 'warning',
    explanation: '見積もりの4倍の時間が経っても"あと少し"のまま(80%の罠)',
  },
  {
    id: 'small-delays',
    text: '個別のタスクは予定より0.1〜0.2日ずつ遅れているが、合計すると半日分の遅れになっている',
    correctAnswer: 'warning',
    explanation: '個別には小さくても、積み重なると無視できない遅れになっている',
  },
  {
    id: 'vague-test-report',
    text: '「テスト、ちゃんとやっときました」とだけ報告があり、件数や結果の詳細が語られない',
    correctAnswer: 'warning',
    explanation: '「ちゃんとやった」という言葉だけで、具体的な内容が語られていない曖昧な報告',
  },
  {
    id: 'concrete-report',
    text: '見積もり通りの時間で、「集計処理が完成しました、テストも3パターン通しました」と報告がある',
    correctAnswer: 'on-track',
    explanation: '見積もり通りの時間で、具体的な内容(件数・結果)を伴った報告になっている',
  },
];

export const PROGRESS_SIGN_SUMMARY =
  '1番と2番は、どちらも『もうすぐ終わる』という報告でした。違いは、かかっている時間です。\n遅れの兆候は、\n・見積もりより大幅に時間がかかっている\n・小さな遅れが積み重なっている\n・報告の中身が具体的でない\nといったところに表れます';
