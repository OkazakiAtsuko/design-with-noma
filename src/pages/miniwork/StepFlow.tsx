import { Fragment } from 'react';
import './StepFlow.css';

// 「誰が → 何をする」の箱を横一列に矢印でつないだ簡単な流れ図（4-3の修正申請の基本の流れ）。
// ミニワークの題材の枠（.user-mini-work__subject）の中に置いて使う。

export interface StepFlowStep {
  actor: string; // 誰が
  action: string; // 何をする
}

interface StepFlowProps {
  steps: StepFlowStep[];
}

export function StepFlow({ steps }: StepFlowProps) {
  return (
    <ol className="step-flow">
      {steps.map((step, index) => (
        <Fragment key={`${step.actor}-${step.action}`}>
          {index > 0 && (
            <li className="step-flow__arrow" aria-hidden="true">
              →
            </li>
          )}
          <li className="step-flow__step">
            <span className="step-flow__actor">{step.actor}</span>
            <span className="step-flow__action">{step.action}</span>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
