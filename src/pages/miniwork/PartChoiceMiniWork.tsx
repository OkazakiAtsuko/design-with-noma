import { useState } from 'react';
import { markCompleted } from '../../lib/progressStore';
import { DOCUMENT_PARTS, DOCUMENT_REFERENCE_INFO } from '../../miniwork-data/documentParts';
import { Button } from '../../user/components/Button';
import './PartChoiceMiniWork.css';

interface PartChoiceMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function PartChoiceMiniWork({ itemKey, onComplete }: PartChoiceMiniWorkProps) {
  // 正解の選択肢がA・Bどちらの位置に出るかを、項目ごとにランダムに入れ替える（表示中は変えない）
  const [swapped] = useState(() => DOCUMENT_PARTS.map(() => Math.random() < 0.5));
  const [correct, setCorrect] = useState<boolean[]>(() => DOCUMENT_PARTS.map(() => false));
  const [wrongPart, setWrongPart] = useState<number | null>(null);

  function handleOptionClick(index: number, isCorrectOption: boolean) {
    if (correct[index]) return;
    if (isCorrectOption) {
      setCorrect((current) => current.map((value, idx) => (idx === index ? true : value)));
      setWrongPart(null);
    } else {
      setWrongPart(index);
    }
  }

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
  }

  const highlightedKeys = new Set(
    DOCUMENT_PARTS.filter((_, index) => correct[index]).map((part) => part.referenceKey),
  );
  const canComplete = correct.length > 0 && correct.every(Boolean);

  return (
    <div>
      <h1>資料を整えよう</h1>

      <div className="part-choice-mini-work__reference-panel">
        {DOCUMENT_REFERENCE_INFO.map((entry) => (
          <div
            key={entry.key}
            className={[
              'user-progress-card',
              'part-choice-mini-work__reference-card',
              highlightedKeys.has(entry.key) ? 'part-choice-mini-work__reference-card--highlighted' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="user-progress-card__label">{entry.label}</div>
            <div className="user-progress-card__value">{entry.value}</div>
          </div>
        ))}
      </div>

      <p className="user-mini-work__question">資料を組み立てよう（各パーツを選択）</p>

      {DOCUMENT_PARTS.map((part, index) => {
        const isSwapped = swapped[index];
        const leftIsCorrect = isSwapped ? part.correctOption === 'B' : part.correctOption === 'A';
        const leftText = isSwapped ? part.optionB : part.optionA;
        const rightText = isSwapped ? part.optionA : part.optionB;
        const rightIsCorrect = !leftIsCorrect;
        const isCorrect = correct[index];

        return (
          <div key={part.label} className="part-choice-mini-work__part">
            <div className="part-choice-mini-work__part-label">{part.label}</div>
            <div className="part-choice-mini-work__options">
              <button
                type="button"
                className={[
                  'part-choice-mini-work__option',
                  isCorrect && leftIsCorrect ? 'part-choice-mini-work__option--correct' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={isCorrect}
                onClick={() => handleOptionClick(index, leftIsCorrect)}
              >
                {isCorrect && leftIsCorrect && '✓ '}
                {leftText}
              </button>
              <button
                type="button"
                className={[
                  'part-choice-mini-work__option',
                  isCorrect && rightIsCorrect ? 'part-choice-mini-work__option--correct' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={isCorrect}
                onClick={() => handleOptionClick(index, rightIsCorrect)}
              >
                {isCorrect && rightIsCorrect && '✓ '}
                {rightText}
              </button>
            </div>
            {wrongPart === index && !isCorrect && (
              <div className="user-feedback-pill user-feedback-pill--incorrect" role="status">
                聞き出した情報をもう一度見てから選んでみよう
              </div>
            )}
          </div>
        );
      })}

      <div className="user-actions">
        <Button onClick={handleFinish} disabled={!canComplete}>
          完了
        </Button>
      </div>
    </div>
  );
}
