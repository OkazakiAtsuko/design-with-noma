import { useEffect, useState } from 'react';
import { shuffle } from '../../lib/shuffle';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { ATTENDANCE_RECORD_FIELD_CANDIDATES } from '../../miniwork-data/attendanceRecordFields';
import { JudgementFeedback } from './JudgementFeedback';
import type { JudgeItem } from './judgement';
import './RecordFieldChecklistMiniWork.css';

// ミニワーク3-3「出勤記録の項目を洗い出そう！」
// 野間のメモの8項目から、出勤の記録1件分に本当に必要なものにチェックを入れる（原本: docs/ミニワークの集約.md 3-3）。
// 正解（correctAnswer）は「チェックを入れるべきか」。チェックなしで「不要」が正解の項目も○になる。
const ITEMS: JudgeItem<boolean>[] = ATTENDANCE_RECORD_FIELD_CANDIDATES.map((field) => ({
  id: field.id,
  text: field.name,
  correctAnswer: field.required,
  explanation: field.explanation,
}));

function answerLabel(required: boolean): string {
  return required ? '必要（チェックを入れる）' : '不要（チェックしない）';
}

interface RecordFieldChecklistMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function RecordFieldChecklistMiniWork({ itemKey, onComplete }: RecordFieldChecklistMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [shuffledItems] = useState(() => shuffle(ITEMS));
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());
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

  function toggle(id: string) {
    setCheckedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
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
        answer_data: null, // チェックした項目・正誤結果は保存しない（完了したことのみ記録する）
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

  return (
    <div>
      <h1>出勤記録の項目を洗い出そう！</h1>
      <p className="user-mini-work__question">
        野間くんのメモを見て、出勤の記録に本当に必要な項目にチェックを入れよう
      </p>

      <div className="record-field-checklist-mini-work__memo">
        <p className="record-field-checklist-mini-work__memo-title">出勤の記録に必要なもの（野間メモ）</p>
        <ul className="record-field-checklist-mini-work__list">
          {shuffledItems.map((item) => {
            const isChecked = checkedIds.has(item.id);
            const correct = isChecked === item.correctAnswer;
            return (
              <li
                key={item.id}
                className={[
                  'record-field-checklist-mini-work__item',
                  checked && !correct && 'record-field-checklist-mini-work__item--incorrect',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <label className="record-field-checklist-mini-work__label">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    disabled={checked}
                    onChange={() => toggle(item.id)}
                  />
                  <span>{item.text}</span>
                </label>
                {checked && (
                  <JudgementFeedback
                    correct={correct}
                    correctAnswerLabel={answerLabel(item.correctAnswer)}
                    explanation={item.explanation}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {!checked ? (
        <div className="user-actions">
          <Button onClick={() => setChecked(true)} disabled={checkedIds.size === 0}>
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
