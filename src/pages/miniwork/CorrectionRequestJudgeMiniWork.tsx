import {
  CORRECTION_REQUEST_BASIC_FLOW,
  CORRECTION_REQUEST_CASES,
  CORRECTION_REQUEST_PATH_CHOICES,
} from '../../miniwork-data/correctionRequestCases';
import { ChoiceJudgeMiniWork } from './ChoiceJudgeMiniWork';
import { StepFlow } from './StepFlow';

// ミニワーク4-3「これは正常系？イレギュラー？」
// 修正申請機能の6つの状況が、正常系（想定どおりの基本ルート）かイレギュラー（それ以外）かを選ぶ
// （原本: docs/ミニワークの集約.md 4-3）。題材として基本の流れを矢印の図で見せる。

const SUBJECT = (
  <figure className="user-mini-work__subject">
    <figcaption className="user-mini-work__subject-label">題材：修正申請機能の基本の流れ（正常系）</figcaption>
    <StepFlow steps={CORRECTION_REQUEST_BASIC_FLOW} />
  </figure>
);

interface CorrectionRequestJudgeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function CorrectionRequestJudgeMiniWork({ itemKey, onComplete }: CorrectionRequestJudgeMiniWorkProps) {
  return (
    <ChoiceJudgeMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="これは正常系？イレギュラー？"
      question="それぞれの状況は、正常系とイレギュラーのどちらかな？"
      subject={SUBJECT}
      choices={CORRECTION_REQUEST_PATH_CHOICES}
      items={CORRECTION_REQUEST_CASES}
    />
  );
}
