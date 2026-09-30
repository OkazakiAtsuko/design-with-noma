import {
  PROGRESS_SIGN_CASES,
  PROGRESS_SIGN_CHOICES,
  PROGRESS_SIGN_HINT,
  PROGRESS_SIGN_SUBJECT,
  PROGRESS_SIGN_SUMMARY,
} from '../../miniwork-data/progressSignCases';
import { ChoiceJudgeMiniWork } from './ChoiceJudgeMiniWork';

// ミニワーク5-3「それ、遅れてる？」
// 5つの進捗の状況が、順調か遅れの兆候ありかを選ぶ（原本: docs/ミニワークの集約.md 5-3）。
// 答え合わせ後に、遅れの兆候が表れるところのまとめを表示する。

const SUBJECT = (
  <figure className="user-mini-work__subject">
    <figcaption className="user-mini-work__subject-label">題材</figcaption>
    <p className="user-mini-work__subject-text">{PROGRESS_SIGN_SUBJECT}</p>
  </figure>
);

const SUMMARY = <p className="choice-judge-mini-work__summary">{PROGRESS_SIGN_SUMMARY}</p>;

interface ProgressSignJudgeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function ProgressSignJudgeMiniWork({ itemKey, onComplete }: ProgressSignJudgeMiniWorkProps) {
  return (
    <ChoiceJudgeMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="それ、遅れてる？"
      question="それぞれの状況は、順調と遅れの兆候ありのどちらかな？"
      subject={SUBJECT}
      hint={PROGRESS_SIGN_HINT}
      choices={PROGRESS_SIGN_CHOICES}
      items={PROGRESS_SIGN_CASES}
      afterCheck={SUMMARY}
    />
  );
}
