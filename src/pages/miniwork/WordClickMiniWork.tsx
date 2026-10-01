import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import './WordClickMiniWork.css';

interface WordClickQuestion {
  segments: string[]; // 文節ごとに区切った配列。全文節がクリック可能。
  answerIndex: number; // segmentsのうち「曖昧な言葉」に該当するインデックス
  ambiguityType: string;
  reason: string;
}

interface MiniWorkContent {
  questions: WordClickQuestion[];
}

interface WordClickMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function WordClickMiniWork({ itemKey, onComplete }: WordClickMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [content, setContent] = useState<MiniWorkContent | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [wrongIndex, setWrongIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('lesson_items')
        .select('id, content')
        .eq('item_key', itemKey)
        .single();

      if (error || !data) {
        setLoadError('ミニワークの読み込みに失敗しました。');
        return;
      }
      setLessonItemId(data.id);
      setContent(data.content as unknown as MiniWorkContent);
    }

    void load();
  }, [itemKey]);

  async function handleFinish() {
    if (!session || !lessonItemId) return;
    setSaving(true);

    await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        answer_data: null, // クリックした文節・誤答の履歴は保存しない（完了したことのみ記録する）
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
    return (
      <div>
        <h1>ミニワーク</h1>
        <div className="user-progress-card">
          <div className="user-progress-card__label">結果</div>
          <div className="user-progress-card__value">5問すべて正解しました</div>
        </div>
        <div className="user-actions">
          <Button onClick={() => void handleFinish()} disabled={saving}>
            {saving ? '記録中...' : '完了'}
          </Button>
        </div>
      </div>
    );
  }

  const question = content.questions[step];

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
        {step + 1} / {content.questions.length}問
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
