import { useEffect, useState, type ReactNode } from 'react';
import { shuffle } from '../../lib/shuffle';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { JudgementFeedback } from './JudgementFeedback';
import type { JudgeChoice, JudgeItem } from './judgement';
import './ChoiceJudgeMiniWork.css';

interface ChoiceJudgeMiniWorkProps<TChoiceId extends string> {
  itemKey: string;
  onComplete: () => void;
  title: string;
  question: string;
  subject?: ReactNode; // 画面上部の題材（4-3の修正申請の流れ図など）
  // 判断のヒント（5-2の目安など）。必要な人だけが見られるよう、最初は閉じておき「ヒントを見る」で開く
  hint?: string;
  choices: JudgeChoice<TChoiceId>[]; // 各問に並べる選択肢（2択・3択）
  items: JudgeItem<TChoiceId>[]; // 出題する問（表示順はランダム）
  afterCheck?: ReactNode; // 答え合わせ後に問の一覧の下へ表示する内容（4-4の3点セットの図など）
}

// 「各問について選択肢から1つ選ぶ → 答え合わせ → 完了」形式のミニワーク共通の画面
// （4-3〜4-5・5-2、5-3・5-4でも使う想定）。選択肢の数（2択・3択）は渡したchoicesの数で決まる。選び直しができ、全問選ぶと答え合わせできる。
// 答え合わせ後は各問に○×・正しい選択・解説を表示する。進捗は「完了」を押した時点で記録する。
export function ChoiceJudgeMiniWork<TChoiceId extends string>({
  itemKey,
  onComplete,
  title,
  question,
  subject,
  hint,
  choices,
  items,
  afterCheck,
}: ChoiceJudgeMiniWorkProps<TChoiceId>) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [shuffledItems] = useState(() => shuffle(items));
  const [answers, setAnswers] = useState<Partial<Record<string, TChoiceId>>>({});
  const [checked, setChecked] = useState(false); // 答え合わせ済みか

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('lesson_items')
        .select('id')
        .eq('item_key', itemKey)
        .single();

      if (error || !data) {
        setLoadError('ミニワークの読み込みに失敗しました。');
        return;
      }
      setLessonItemId(data.id);
    }

    void load();
  }, [itemKey]);

  function select(itemId: string, choiceId: TChoiceId) {
    setAnswers((current) => ({ ...current, [itemId]: choiceId }));
  }

  async function handleFinish() {
    if (!session || !lessonItemId) return;
    setSaving(true);

    await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        answer_data: null, // 選んだ内容・正誤結果は保存しない（完了したことのみ記録する）
      },
      { onConflict: 'user_id,lesson_item_id' },
    );

    setSaving(false);
    onComplete();
  }

  if (loadError) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <p role="alert">{loadError}</p>
      </div>
    );
  }

  const allAnswered = items.every((item) => answers[item.id] !== undefined);

  function choiceLabel(choiceId: TChoiceId): string {
    return choices.find((choice) => choice.id === choiceId)?.label ?? '';
  }

  return (
    <div>
      <h1>{title}</h1>
      <p className="user-mini-work__question">{question}</p>

      {subject}
      {hint && (
        <details className="choice-judge-mini-work__hint">
          <summary>ヒントを見る</summary>
          <p>{hint}</p>
        </details>
      )}

      <ol className="choice-judge-mini-work__list">
        {shuffledItems.map((item) => {
          const answer = answers[item.id];
          const correct = answer === item.correctAnswer;
          return (
            <li
              key={item.id}
              className={[
                'choice-judge-mini-work__item',
                checked && !correct && 'choice-judge-mini-work__item--incorrect',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <div className="choice-judge-mini-work__row">
                <p className="choice-judge-mini-work__text">{item.text}</p>
                <div
                  className="choice-judge-mini-work__choices"
                  role="radiogroup"
                  aria-label={item.text}
                  style={{ gridTemplateColumns: `repeat(${choices.length}, 1fr)` }}
                >
                  {choices.map((choice) => {
                    const selected = answer === choice.id;
                    const isCorrectChoice = choice.id === item.correctAnswer;
                    return (
                      <label
                        key={choice.id}
                        className={[
                          'user-choice',
                          'choice-judge-mini-work__choice',
                          !checked && selected && 'choice-judge-mini-work__choice--selected',
                          // 答え合わせ後：正しい選択は正解の色、間違えて選んだものは不正解の色
                          checked && isCorrectChoice && 'user-choice--correct',
                          checked && selected && !isCorrectChoice && 'user-choice--incorrect',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <input
                          type="radio"
                          className="choice-judge-mini-work__radio"
                          name={`choice-judge-${itemKey}-${item.id}`}
                          value={choice.id}
                          checked={selected}
                          disabled={checked}
                          onChange={() => select(item.id, choice.id)}
                        />
                        {choice.label}
                      </label>
                    );
                  })}
                </div>
              </div>
              {checked && (
                <JudgementFeedback
                  correct={correct}
                  correctAnswerLabel={choiceLabel(item.correctAnswer)}
                  explanation={item.explanation}
                  explanationTag={item.explanationTag}
                />
              )}
            </li>
          );
        })}
      </ol>

      {checked && afterCheck && <div className="choice-judge-mini-work__after-check">{afterCheck}</div>}

      {!checked ? (
        <div className="user-actions">
          <Button onClick={() => setChecked(true)} disabled={!allAnswered}>
            答え合わせ
          </Button>
        </div>
      ) : (
        <div className="user-actions">
          <Button onClick={() => void handleFinish()} disabled={saving}>
            {saving ? '記録中...' : '完了'}
          </Button>
        </div>
      )}
    </div>
  );
}
