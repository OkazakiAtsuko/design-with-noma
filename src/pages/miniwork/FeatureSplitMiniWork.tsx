import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { SPEC_FIELDS } from '../../miniwork-data/specFields';
import './FeatureSplitMiniWork.css';

// 分解の対象：1-8の仕様書の「期待する動作」の1文
const BEHAVIOR_FIELD = SPEC_FIELDS.find((field) => field.id === 'behavior')!;

// この後のシナリオで土井が「3つの機能に分かれる」と解説するため、欄は最初から3つに固定する
const FEATURE_LABELS = ['機能①', '機能②', '機能③'];

interface FeatureSplitMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function FeatureSplitMiniWork({ itemKey, onComplete }: FeatureSplitMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [values, setValues] = useState<string[]>(() => FEATURE_LABELS.map(() => ''));
  const [saving, setSaving] = useState(false);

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

  function updateValue(index: number, value: string) {
    setValues((current) => current.map((item, i) => (i === index ? value : item)));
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
        answer_data: null, // 書き出した機能の内容は保存しない（完了したことのみ記録する）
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

  // 3つすべての欄に入力があれば完了できる（空白・改行だけは未入力として扱う）
  const canComplete = values.every((value) => value.trim() !== '');

  return (
    <div>
      <h1>機能を書き出そう</h1>
      <p className="user-mini-work__question">この1文を、3つの機能に分けて書き出してみよう</p>

      <figure className="user-mini-work__subject">
        <figcaption className="user-mini-work__subject-label">{BEHAVIOR_FIELD.label}</figcaption>
        <p className="user-mini-work__subject-text">{BEHAVIOR_FIELD.content}</p>
      </figure>

      {/* 記入例・プレースホルダーは入れない（1つ目の答えそのものになってしまうため） */}
      <div className="feature-split-mini-work__fields">
        {FEATURE_LABELS.map((label, index) => (
          <div key={label}>
            <label htmlFor={`feature-split-${index}`} className="feature-split-mini-work__field-label">
              {label}
            </label>
            <textarea
              id={`feature-split-${index}`}
              className="user-textarea feature-split-mini-work__textarea"
              rows={2}
              value={values[index]}
              onChange={(event) => updateValue(index, event.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="user-actions">
        <Button onClick={() => void handleFinish()} disabled={!canComplete || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
