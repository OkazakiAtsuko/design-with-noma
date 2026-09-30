import {
  INVALID_VALUE_CASES,
  INVALID_VALUE_CHOICES,
  TEST_KIND_SCOPES,
  TEST_KIND_SUMMARY_CAPTION,
  TEST_KINDS,
} from '../../miniwork-data/invalidValueCases';
import { LATE_AND_OVERTIME_RULES } from '../../miniwork-data/judgementRules';
import { ChoiceJudgeMiniWork } from './ChoiceJudgeMiniWork';
import { JudgementRulesSubject } from './JudgementRulesSubject';
import { TestKindSummary } from './TestKindSummary';

// ミニワーク4-5「これは境界値？異常系？」
// テストの6つの状況が、境界値か異常系かを選ぶ（原本: docs/ミニワークの集約.md 4-5）。
// 答え合わせ後に、4章で学んだテストの種類（正常系・境界値・異常系）のまとめ図を見せる。

const SUBJECT = <JudgementRulesSubject rules={LATE_AND_OVERTIME_RULES} />;

const TEST_KIND_SUMMARY = (
  <TestKindSummary
    title="4章で学んだテストの種類"
    scopes={TEST_KIND_SCOPES}
    kinds={TEST_KINDS}
    caption={TEST_KIND_SUMMARY_CAPTION}
  />
);

interface InvalidValueJudgeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function InvalidValueJudgeMiniWork({ itemKey, onComplete }: InvalidValueJudgeMiniWorkProps) {
  return (
    <ChoiceJudgeMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="これは境界値？異常系？"
      question="それぞれの状況は、境界値と異常系のどちらかな？"
      subject={SUBJECT}
      choices={INVALID_VALUE_CHOICES}
      items={INVALID_VALUE_CASES}
      afterCheck={TEST_KIND_SUMMARY}
    />
  );
}
