import { GRANULARITY_ZONES } from '../../miniwork-data/granularity';
import {
  TASK_GRANULARITY_CASES,
  TASK_GRANULARITY_HINT,
  TASK_GRANULARITY_SUBJECT,
  TASK_GRANULARITY_SUMMARY,
} from '../../miniwork-data/taskGranularityCases';
import { ChoiceJudgeMiniWork } from './ChoiceJudgeMiniWork';

// ミニワーク5-2「ちょうどいい塩梅の粒度、ふたたび」
// 残業アラート機能を作るための6つのタスクが、粗すぎる・ちょうどいい・細かすぎるのどれかを選ぶ
// （原本: docs/ミニワークの集約.md 5-2）。3-2（機能の粒度）の「ふたたび」として、同じ3分類を使う。

const SUBJECT = (
  <figure className="user-mini-work__subject">
    <figcaption className="user-mini-work__subject-label">題材</figcaption>
    <p className="user-mini-work__subject-text">{TASK_GRANULARITY_SUBJECT}</p>
  </figure>
);

const SUMMARY = <p className="choice-judge-mini-work__summary">{TASK_GRANULARITY_SUMMARY}</p>;

interface TaskGranularityJudgeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function TaskGranularityJudgeMiniWork({ itemKey, onComplete }: TaskGranularityJudgeMiniWorkProps) {
  return (
    <ChoiceJudgeMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="ちょうどいい塩梅の粒度、ふたたび"
      question="それぞれのタスクの粒度は、粗すぎる・ちょうどいい・細かすぎるのどれかな？"
      subject={SUBJECT}
      hint={TASK_GRANULARITY_HINT}
      choices={GRANULARITY_ZONES}
      items={TASK_GRANULARITY_CASES}
      afterCheck={SUMMARY}
    />
  );
}
