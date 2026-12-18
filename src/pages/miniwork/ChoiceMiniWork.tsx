import { useState } from 'react';
import { markCompleted } from '../../lib/progressStore';
import { FIVE_W1H_CHOICES, FIVE_W1H_QUESTIONS } from '../../miniwork-data/fiveW1H';
import { Button } from '../../user/components/Button';

interface ChoiceMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function ChoiceMiniWork({ itemKey, onComplete }: ChoiceMiniWorkProps) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
  }

  const isFinished = step >= FIVE_W1H_QUESTIONS.length;

  if (isFinished) {
    const correctCount = results.filter(Boolean).length;
    return (
      <div>
        <h1>ミニワーク</h1>
        <div className="user-progress-card">
          <div className="user-progress-card__label">結果</div>
          <div className="user-progress-card__value">
            {FIVE_W1H_QUESTIONS.length}問中{correctCount}問正解
          </div>
        </div>
        <div className="user-actions">
          <Button onClick={handleFinish}>
            ゲームにもどる
          </Button>
        </div>
      </div>
    );
  }

  const question = FIVE_W1H_QUESTIONS[step];
  const isCorrect = selected === question.answer;

  function handleSelect(choice: string) {
    if (selected) return;
    setSelected(choice);
    setResults((current) => [...current, choice === question.answer]);
  }

  function handleNext() {
    setSelected(null);
    setStep((current) => current + 1);
  }

  return (
    <div>
      <h1>ミニワーク</h1>
      <p className="user-mini-work__progress">
        {step + 1} / {FIVE_W1H_QUESTIONS.length}問
      </p>
      <p className="user-mini-work__question">{question.text}</p>

      <div className="user-choice-grid">
        {FIVE_W1H_CHOICES.map((choice) => {
          const showAsCorrect = selected !== null && choice === question.answer;
          const showAsIncorrect = selected === choice && !isCorrect;
          return (
            <button
              key={choice}
              type="button"
              className={[
                'user-choice',
                showAsCorrect ? 'user-choice--correct' : '',
                showAsIncorrect ? 'user-choice--incorrect' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              disabled={selected !== null}
              onClick={() => handleSelect(choice)}
            >
              {choice}
              {showAsCorrect && <span aria-hidden="true"> 〇</span>}
              {showAsIncorrect && <span aria-hidden="true"> ×</span>}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          className={`user-feedback-pill ${
            isCorrect ? 'user-feedback-pill--correct' : 'user-feedback-pill--incorrect'
          }`}
          role="status"
        >
          {isCorrect ? '〇 せいかい！' : `× おしい、正解は「${question.answer}」`}
        </div>
      )}

      <div className="user-actions">
        <Button onClick={handleNext} disabled={selected === null}>
          つぎへ
        </Button>
      </div>
    </div>
  );
}
