import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { Button } from '../user/components/Button';

interface Question {
  text: string;
  answer: string;
}

interface MiniWorkContent {
  choices: string[];
  questions: Question[];
}

// このスクリーンでは「1-3.5W1Hを選択しよう」（原本: docs/ミニワークの集約.md）を固定で出題する。
// どのミニワークをいつ出題するかの進行制御は別タスクで実装する。
const TARGET_ITEM_KEY = '1-3';

export function MiniWorkPage() {
  const { session } = useAuth();
  const navigate = useNavigate();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [content, setContent] = useState<MiniWorkContent | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('lesson_items')
        .select('id, content')
        .eq('item_key', TARGET_ITEM_KEY)
        .single();

      if (error || !data) {
        setLoadError('ミニワークの読み込みに失敗しました。');
        return;
      }
      setLessonItemId(data.id);
      setContent(data.content as unknown as MiniWorkContent);
    }

    void load();
  }, []);

  async function handleFinish() {
    if (!session || !lessonItemId) return;
    setSaving(true);

    await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        answer_data: { results },
      },
      { onConflict: 'user_id,lesson_item_id' },
    );

    setSaving(false);
    navigate('/game');
  }

  if (loadError) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <p role="alert">{loadError}</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <p>読み込み中...</p>
      </div>
    );
  }

  const isFinished = step >= content.questions.length;

  if (isFinished) {
    const correctCount = results.filter(Boolean).length;
    return (
      <div>
        <h1>ミニワーク</h1>
        <div className="user-progress-card">
          <div className="user-progress-card__label">結果</div>
          <div className="user-progress-card__value">
            {content.questions.length}問中{correctCount}問正解
          </div>
        </div>
        <div className="user-actions">
          <Button onClick={() => void handleFinish()} disabled={saving}>
            {saving ? '記録中...' : 'ゲームにもどる'}
          </Button>
        </div>
      </div>
    );
  }

  const question = content.questions[step];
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
        {step + 1} / {content.questions.length}問
      </p>
      <p className="user-mini-work__question">{question.text}</p>

      <div className="user-choice-grid">
        {content.choices.map((choice) => {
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
