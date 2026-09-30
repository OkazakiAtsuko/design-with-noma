import {
  LATE_CHECK_COLUMNS,
  LATE_CHECK_MODEL_ANSWER,
  LATE_CHECK_REVEAL_NOTE,
  LATE_CHECK_ROWS,
  LATE_CHECK_RULE,
} from '../../miniwork-data/lateCheck';
import { ReflectionMiniWork } from './ReflectionMiniWork';
import { ResultTable } from './ResultTable';

// ミニワーク4-1「"正しくない"の言語化」
// エラーなく動いている遅刻判定機能が"正しくない"のはなぜかを自由記述する
// （原本: docs/ミニワークの集約.md 4-1）。正解・不正解はなく、内容のチェックはしない。
// 完了後に想定解答を「考え方の例」として表示し、一覧表のCさん（時差出勤）の行を強調する。

interface LateCheckReflectionMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function LateCheckReflectionMiniWork({ itemKey, onComplete }: LateCheckReflectionMiniWorkProps) {
  return (
    <ReflectionMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title={'"正しくない"の言語化'}
      question="判定処理はエラーなく動いています。それなのに、この機能が『正しくない』と言えるのはなぜでしょう？自分の言葉で説明してみよう"
      subject={({ submitted }) => (
        <figure className="user-mini-work__subject">
          <figcaption className="user-mini-work__subject-label">題材：遅刻判定機能</figcaption>
          <p className="user-mini-work__subject-text">{LATE_CHECK_RULE}</p>
          <ResultTable
            caption="判定結果の一覧"
            columns={LATE_CHECK_COLUMNS}
            rows={LATE_CHECK_ROWS}
            revealed={submitted}
            revealNote={LATE_CHECK_REVEAL_NOTE}
          />
        </figure>
      )}
      textLabel="理由"
      referenceTitle="考え方の例"
      referenceLead="正解はありません。自分の説明と見比べてみよう"
      reference={<p className="reflection-mini-work__reference-text">{LATE_CHECK_MODEL_ANSWER}</p>}
    />
  );
}
