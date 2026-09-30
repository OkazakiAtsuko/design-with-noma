import type { JudgementRule } from '../../miniwork-data/judgementRules';

// 判定のルールを箇条書きで示す題材の枠（4-4・4-5）。

interface JudgementRulesSubjectProps {
  rules: JudgementRule[];
}

export function JudgementRulesSubject({ rules }: JudgementRulesSubjectProps) {
  return (
    <figure className="user-mini-work__subject">
      <figcaption className="user-mini-work__subject-label">題材：判定のルール</figcaption>
      <ul className="user-mini-work__subject-text">
        {rules.map((item) => (
          <li key={item.name}>
            {item.name}：{item.rule}
          </li>
        ))}
      </ul>
    </figure>
  );
}
