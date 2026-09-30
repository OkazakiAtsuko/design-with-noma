import {
  BOUNDARY_VALUE_CASES,
  BOUNDARY_VALUE_CHOICES,
  BOUNDARY_VALUE_SET_CAPTION,
  LATE_CHECK_BOUNDARY_POINTS,
  LATE_CHECK_BOUNDARY_ZONES,
} from '../../miniwork-data/boundaryValueCases';
import { LATE_AND_OVERTIME_RULES } from '../../miniwork-data/judgementRules';
import { BoundaryNumberLine } from './BoundaryNumberLine';
import { ChoiceJudgeMiniWork } from './ChoiceJudgeMiniWork';
import { JudgementRulesSubject } from './JudgementRulesSubject';

// ミニワーク4-4「この値、正常系？境界値？」
// テストで使う6つの値が、正常系か境界値かを選ぶ（原本: docs/ミニワークの集約.md 4-4）。
// 答え合わせ後に、遅刻判定の3点セット（8:59・9:00・9:01）を数直線風の図で見せる。

// 5・6問目は残業時間のため、残業アラートのルールもあわせて示す
const SUBJECT = <JudgementRulesSubject rules={LATE_AND_OVERTIME_RULES} />;

const BOUNDARY_SET_FIGURE = (
  <BoundaryNumberLine
    title="境界値の3点セット（遅刻判定の場合）"
    zones={LATE_CHECK_BOUNDARY_ZONES}
    points={LATE_CHECK_BOUNDARY_POINTS}
    caption={BOUNDARY_VALUE_SET_CAPTION}
  />
);

interface BoundaryValueJudgeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function BoundaryValueJudgeMiniWork({ itemKey, onComplete }: BoundaryValueJudgeMiniWorkProps) {
  return (
    <ChoiceJudgeMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="この値、正常系？境界値？"
      question="それぞれのテストの値は、正常系と境界値のどちらかな？"
      subject={SUBJECT}
      choices={BOUNDARY_VALUE_CHOICES}
      items={BOUNDARY_VALUE_CASES}
      afterCheck={BOUNDARY_SET_FIGURE}
    />
  );
}
