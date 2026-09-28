import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import './PartChoiceMiniWork.css';

type ReferenceKey = 'Who' | 'What' | 'When' | 'Where' | 'Why' | 'How';

interface ReferenceInfoEntry {
  key: ReferenceKey;
  label: string;
  value: string;
}

interface Part {
  label: string;
  optionA: string;
  optionB: string;
  correctOption: 'A' | 'B';
  referenceKey: ReferenceKey;
}

interface MiniWorkContent {
  referenceInfo: ReferenceInfoEntry[];
  parts: Part[];
}

interface PartChoiceMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function PartChoiceMiniWork({ itemKey, onComplete }: PartChoiceMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [content, setContent] = useState<MiniWorkContent | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [swapped, setSwapped] = useState<boolean[] | null>(null);
  const [correct, setCorrect] = useState<boolean[]>([]);
  const [wrongPart, setWrongPart] = useState<number | null>(null);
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

      const loadedContent = data.content as unknown as MiniWorkContent;
      setContent(loadedContent);
      setSwapped(loadedContent.parts.map(() => Math.random() < 0.5));
      setCorrect(loadedContent.parts.map(() => false));
    }

    void load();
  }, [itemKey]);

  function handleOptionClick(index: number, isCorrectOption: boolean) {
    if (correct[index]) return;
    if (isCorrectOption) {
      setCorrect((current) => current.map((value, idx) => (idx === index ? true : value)));
      setWrongPart(null);
    } else {
      setWrongPart(index);
    }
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
        answer_data: null, // 選んだ選択肢・誤答履歴は保存しない（完了したことのみ記録する。1-1/1-2と同じ方針）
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

  if (!content || !swapped) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <p>読み込み中...</p>
      </div>
    );
  }

  const highlightedKeys = new Set(
    content.parts.filter((_, index) => correct[index]).map((part) => part.referenceKey),
  );
  const canComplete = correct.length > 0 && correct.every(Boolean);

  return (
    <div>
      <h1>資料を整えよう</h1>

      <div className="part-choice-mini-work__reference-panel">
        {content.referenceInfo.map((entry) => (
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

      {content.parts.map((part, index) => {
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
        <Button onClick={() => void handleFinish()} disabled={!canComplete || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
