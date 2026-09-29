import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import './OrigamiInstructionMiniWork.css';

interface OrigamiInstructionMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function OrigamiInstructionMiniWork({ itemKey, onComplete }: OrigamiInstructionMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [text, setText] = useState('');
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

  async function handleFinish() {
    if (!session || !lessonItemId) return;
    setSaving(true);

    await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        answer_data: null, // 記入した折り方の説明は保存しない（完了したことのみ記録する）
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

  const canComplete = text.trim() !== '';

  return (
    <div>
      <h1>折り紙の指示をだそう！</h1>
      <p className="user-mini-work__question">
        紙飛行機を折ったことがない人に、言葉だけで折り方を伝えてみよう
      </p>
      <div className="origami-instruction-mini-work__notes">
        <p>手元に紙があれば、実際に折りながら書いてみよう</p>
        <p>うまく書けなくても大丈夫！</p>
      </div>

      {/* 手順の分け方自体を考えてもらうため、手順番号・行分割・プレースホルダーは付けない */}
      <textarea
        className="user-textarea origami-instruction-mini-work__textarea"
        aria-label="紙飛行機の折り方"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <div className="user-actions">
        <Button onClick={() => void handleFinish()} disabled={!canComplete || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
