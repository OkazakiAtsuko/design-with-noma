import { ResultBadge } from '../../dragdrop/ResultBadge';
import './JudgementFeedback.css';

interface JudgementFeedbackProps {
  correct: boolean; // ○か×か
  correctAnswerLabel: string; // 正解の答え（「必要」「イレギュラー」など）
  explanation: string;
  explanationTag?: string; // 解説の頭に付けるラベル（4-3の「ひっかけ問題」など）
}

// 項目ごとに判断して答え合わせするミニワーク（3-3、4-3〜5-4）共通の、1項目分の答え合わせ表示。
// ○×と正解を1行目に、解説を2行目に表示する。間違えた項目は正解を強調して、正しい答えが分かるようにする。
export function JudgementFeedback({ correct, correctAnswerLabel, explanation, explanationTag }: JudgementFeedbackProps) {
  return (
    <div className="judgement-feedback">
      <div className="judgement-feedback__header">
        <ResultBadge correct={correct} />
        <span
          className={[
            'judgement-feedback__answer',
            !correct && 'judgement-feedback__answer--incorrect',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {correct ? '正解' : '正しくは'}：{correctAnswerLabel}
        </span>
      </div>
      <p className="judgement-feedback__explanation">
        {explanationTag && <span className="judgement-feedback__tag">{explanationTag}</span>}
        {explanation}
      </p>
    </div>
  );
}
