import { OVERTIME_ALERT_MODEL_ANSWER, OVERTIME_ALERT_RULE } from '../../miniwork-data/overtimeAlertCheck';
import { ReflectionMiniWork } from './ReflectionMiniWork';

// ミニワーク4-2「"動くが正しくない"機能の言語化」
// 残業アラート機能に、4-1と同じような「動くが正しくない」落とし穴がないかを考えて自由記述する
// （原本: docs/ミニワークの集約.md 4-2）。明確な正解はなく、内容のチェックはしない。
// 落とし穴を自分で探させるため、4-1のような判定結果の一覧表は出さない。

const SUBJECT = (
  <figure className="user-mini-work__subject">
    <figcaption className="user-mini-work__subject-label">題材：残業アラート機能</figcaption>
    <p className="user-mini-work__subject-text">{OVERTIME_ALERT_RULE}</p>
  </figure>
);

interface OvertimeAlertReflectionMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function OvertimeAlertReflectionMiniWork({ itemKey, onComplete }: OvertimeAlertReflectionMiniWorkProps) {
  return (
    <ReflectionMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title={'"動くが正しくない"機能の言語化'}
      question="この機能にも、4-1のような『動いているけど正しくない』落とし穴はないかな？考えたことを書いてみよう"
      subject={SUBJECT}
      hint="4-1では『全員に同じ基準を当てはめていたこと』が落とし穴でした"
      textLabel="気づいたこと"
      referenceTitle="考え方の例"
      referenceLead="例えば、こんな落とし穴が考えられます。ほかにも、あなたが見つけた落とし穴があれば、それも大切な気づきです"
      reference={<p className="reflection-mini-work__reference-text">{OVERTIME_ALERT_MODEL_ANSWER}</p>}
    />
  );
}
