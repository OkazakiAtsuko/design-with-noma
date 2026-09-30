import {
  REPORT_DECISION_CASES,
  REPORT_DECISION_CHOICES,
  REPORT_DECISION_HINT,
  REPORT_DECISION_SUBJECT,
  REPORT_DECISION_SUMMARY,
} from '../../miniwork-data/reportDecisionCases';
import { ChoiceJudgeMiniWork } from './ChoiceJudgeMiniWork';

// ミニワーク5-4「報告すべき？」
// 作業中に起きた6つの出来事が、様子見でOKか今すぐ伝えるべきかを選ぶ（原本: docs/ミニワークの集約.md 5-4）。
// 答え合わせ後に、今すぐ伝えるべき場面と「迷ったら伝える」ことのまとめを表示する。

const SUBJECT = (
  <figure className="user-mini-work__subject">
    <figcaption className="user-mini-work__subject-label">題材</figcaption>
    <p className="user-mini-work__subject-text">{REPORT_DECISION_SUBJECT}</p>
  </figure>
);

const SUMMARY = <p className="choice-judge-mini-work__summary">{REPORT_DECISION_SUMMARY}</p>;

interface ReportDecisionJudgeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function ReportDecisionJudgeMiniWork({ itemKey, onComplete }: ReportDecisionJudgeMiniWorkProps) {
  return (
    <ChoiceJudgeMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="報告すべき？"
      question="それぞれの出来事は、様子見でOKと今すぐ伝えるべきのどちらかな？"
      subject={SUBJECT}
      hint={REPORT_DECISION_HINT}
      choices={REPORT_DECISION_CHOICES}
      items={REPORT_DECISION_CASES}
      afterCheck={SUMMARY}
    />
  );
}
