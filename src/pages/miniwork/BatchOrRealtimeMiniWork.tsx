import { ReflectionMiniWork, type ReflectionChoice } from './ReflectionMiniWork';
import './BatchOrRealtimeMiniWork.css';

// ミニワーク3-8「理由を考えよう」
// 経理部の残業アラート機能を「月末バッチのまま」にするか「リアルタイム化する」か、どちらかを選んで
// 理由を自由記述する（原本: docs/ミニワークの集約.md 3-8）。どちらを選んでも正解で、内容のチェックはしない。
type PlanId = 'batch' | 'realtime';

const PLANS: (ReflectionChoice & { id: PlanId; description: string })[] = [
  {
    id: 'batch',
    label: '月末バッチのまま',
    description: '月末にまとめて全員分の残業時間を集計し、アラートを出す（今のループ処理のまま）',
  },
  {
    id: 'realtime',
    label: 'リアルタイム化する',
    description: '打刻のたびに残業時間をチェックし、すぐにアラートを出す',
  },
];

// 回答例の表（行＝観点、列＝案）
const EXAMPLE_ROWS: { label: string; answers: Record<PlanId, string> }[] = [
  {
    label: '作る側',
    answers: {
      batch: '作りやすい(今のループ処理のまま)',
      realtime: '打刻のたびにチェックが必要になり複雑',
    },
  },
  {
    label: '使いやすさ',
    answers: {
      batch: '気づくのが月末で、対応が後手に回る',
      realtime: 'すぐ気づけて、早めに対応できる',
    },
  },
];

const SUBJECT = (
  <figure className="user-mini-work__subject">
    <figcaption className="user-mini-work__subject-label">題材</figcaption>
    <p className="user-mini-work__subject-text">
      経理部の残業アラート機能を、「月末バッチのまま」にするか「リアルタイム化する」か
    </p>
    <dl className="batch-or-realtime-mini-work__plans">
      {PLANS.map((plan) => (
        <div key={plan.id} className="batch-or-realtime-mini-work__plan">
          <dt>{plan.label}</dt>
          <dd>{plan.description}</dd>
        </div>
      ))}
    </dl>
  </figure>
);

const EXAMPLE_TABLE = (
  <table className="batch-or-realtime-mini-work__example">
    <thead>
      <tr>
        <th aria-label="観点" />
        {PLANS.map((plan) => (
          <th key={plan.id} scope="col">
            {plan.label}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {EXAMPLE_ROWS.map((row) => (
        <tr key={row.label}>
          <th scope="row">{row.label}</th>
          {PLANS.map((plan) => (
            <td key={plan.id}>{row.answers[plan.id]}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

interface BatchOrRealtimeMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function BatchOrRealtimeMiniWork({ itemKey, onComplete }: BatchOrRealtimeMiniWorkProps) {
  return (
    <ReflectionMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="理由を考えよう"
      question="あなたならどちらにする？ 選んだ理由も書いてみよう"
      subject={SUBJECT}
      hint="3-7のように、作る側・使う側それぞれの立場から考えてみよう"
      choices={PLANS}
      choiceLegend="どちらにする？"
      textLabel="理由"
      referenceTitle="考え方の例"
      referenceLead="どちらを選んでも正解です。大切なのは、理由をもって選ぶことです"
      reference={EXAMPLE_TABLE}
    />
  );
}
