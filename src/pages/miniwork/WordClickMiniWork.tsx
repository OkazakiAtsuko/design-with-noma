import { useState } from 'react';
import { markCompleted } from '../../lib/progressStore';
import { AMBIGUOUS_WORD_QUESTIONS } from '../../miniwork-data/ambiguousWords';
import { Button } from '../../user/components/Button';
import './WordClickMiniWork.css';

interface WordClickMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function WordClickMiniWork({ itemKey, onComplete }: WordClickMiniWorkProps) {
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [wrongIndex, setWrongIndex] = useState<number | null>(null);

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
  }

  const isFinished = step >= AMBIGUOUS_WORD_QUESTIONS.length;

  if (isFinished) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <div className="user-progress-card">
          <div className="user-progress-card__label">結果</div>
          <div className="user-progress-card__value">5問すべて正解しました</div>
        </div>
        <div className="user-actions">
          <Button onClick={handleFinish}>
            完了
          </Button>
        </div>
      </div>
    );
  }

  const question = AMBIGUOUS_WORD_QUESTIONS[step];

  function handleSegmentClick(index: number) {
    if (answered) return;
    if (index === question.answerIndex) {
      setAnswered(true);
      setWrongIndex(null);
    } else {
      setWrongIndex(index);
    }
  }

  function handleNext() {
    setAnswered(false);
    setWrongIndex(null);
    setStep((current) => current + 1);
  }

  return (
    <div>
      <h1>ミニワーク</h1>
      <p className="user-mini-work__progress">
        {step + 1} / {AMBIGUOUS_WORD_QUESTIONS.length}問
      </p>
      <p className="user-mini-work__question">曖昧な言葉をクリックしよう</p>

      <p className="word-click-mini-work__sentence">
        {question.segments.map((segment, index) => (
          <button
            key={index}
            type="button"
            className={[
              'word-click-mini-work__segment',
              answered && index === question.answerIndex ? 'word-click-mini-work__segment--correct' : '',
              !answered && index === wrongIndex ? 'word-click-mini-work__segment--wrong' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            disabled={answered}
            onClick={() => handleSegmentClick(index)}
          >
            {segment}
          </button>
        ))}
      </p>

      {wrongIndex !== null && !answered && (
        <div className="user-feedback-pill user-feedback-pill--incorrect" role="status">
          それは具体的な言葉かも？もう一度探してみよう
        </div>
      )}

      {answered && (
        <>
          <div className="user-progress-card">
            <div className="user-progress-card__label">曖昧さの種類</div>
            <div className="user-progress-card__value">{question.ambiguityType}</div>
          </div>
          <div className="user-progress-card">
            <div className="user-progress-card__label">理由</div>
            <div className="user-progress-card__value">{question.reason}</div>
          </div>
          <div className="user-actions">
            <Button onClick={handleNext}>つぎへ</Button>
          </div>
        </>
      )}
    </div>
  );
}
