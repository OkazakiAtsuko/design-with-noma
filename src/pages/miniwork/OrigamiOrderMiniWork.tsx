import { useState } from 'react';
import { shuffle } from '../../lib/shuffle';
import { markCompleted } from '../../lib/progressStore';
import { Button } from '../../user/components/Button';
import { ResultBadge } from '../../dragdrop/ResultBadge';
import { PAPER_AIRPLANE_STEPS, type PaperAirplaneStepId } from '../../miniwork-data/paperAirplaneSteps';
import './OrigamiOrderMiniWork.css';

interface OrigamiOrderMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function OrigamiOrderMiniWork({ itemKey, onComplete }: OrigamiOrderMiniWorkProps) {
  const [shuffledIds] = useState(() => shuffle(PAPER_AIRPLANE_STEPS.map((step) => step.id)));
  // 右側の1〜9の枠。途中の枠を空けても後ろは詰めず、次に選んだ手順がその空きに入る
  const [slots, setSlots] = useState<(PaperAirplaneStepId | null)[]>(() => PAPER_AIRPLANE_STEPS.map(() => null));
  const [checked, setChecked] = useState(false);

  function placeStep(stepId: PaperAirplaneStepId) {
    setSlots((current) => {
      const emptyIndex = current.indexOf(null);
      if (emptyIndex === -1) return current;
      return current.map((slot, index) => (index === emptyIndex ? stepId : slot));
    });
  }

  function removeStep(slotIndex: number) {
    setSlots((current) => current.map((slot, index) => (index === slotIndex ? null : slot)));
  }

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
  }

  const stepById = new Map(PAPER_AIRPLANE_STEPS.map((step) => [step.id, step]));
  const poolIds = shuffledIds.filter((id) => !slots.includes(id));
  const allPlaced = slots.every((slot) => slot !== null);

  return (
    <div>
      <h1>折り紙の指示をだそう！2回目！</h1>
      <p className="user-mini-work__question">手順をクリックして、紙飛行機の折り方を正しい順番に並べてみよう</p>

      <div className="origami-order-mini-work__columns">
        <section>
          {!checked ? (
            <>
              <p className="origami-order-mini-work__label">手順</p>
              <div className="origami-order-mini-work__list">
                {poolIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="user-choice origami-order-mini-work__step"
                    onClick={() => placeStep(id)}
                  >
                    {stepById.get(id)!.text}
                  </button>
                ))}
                {poolIds.length === 0 && <p className="origami-order-mini-work__empty">すべて並べました</p>}
              </div>
            </>
          ) : (
            <>
              <p className="origami-order-mini-work__label">正しい順番</p>
              <ol className="origami-order-mini-work__answer">
                {PAPER_AIRPLANE_STEPS.map((step) => (
                  <li key={step.id}>{step.text}</li>
                ))}
              </ol>
            </>
          )}
        </section>

        <section>
          <p className="origami-order-mini-work__label">あなたの順番</p>
          <ol className="origami-order-mini-work__list origami-order-mini-work__slots">
            {slots.map((stepId, index) => {
              const correct = stepId === PAPER_AIRPLANE_STEPS[index].id;
              return (
                <li key={index} className="origami-order-mini-work__slot">
                  <span className="origami-order-mini-work__number">{index + 1}.</span>
                  {stepId ? (
                    <button
                      type="button"
                      className={[
                        'user-choice',
                        'origami-order-mini-work__step',
                        checked && (correct ? 'user-choice--correct' : 'user-choice--incorrect'),
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      disabled={checked}
                      onClick={() => removeStep(index)}
                    >
                      <span>{stepById.get(stepId)!.text}</span>
                      {checked && <ResultBadge correct={correct} />}
                    </button>
                  ) : (
                    <div className="origami-order-mini-work__placeholder" />
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {!checked ? (
        <div className="user-actions">
          <Button onClick={() => setChecked(true)} disabled={!allPlaced}>
            答え合わせ
          </Button>
        </div>
      ) : (
        <div className="user-actions">
          <Button onClick={handleFinish}>
            完了
          </Button>
        </div>
      )}
    </div>
  );
}
