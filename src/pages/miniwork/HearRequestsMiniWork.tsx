import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { DialogueBox } from '../../user/components/DialogueBox';
import { CHARACTERS } from '../../assets/characters';
import { REQUESTERS, type RequesterId } from '../../miniwork-data/requesters';
import './HearRequestsMiniWork.css';

interface HearRequestsMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function HearRequestsMiniWork({ itemKey, onComplete }: HearRequestsMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [heard, setHeard] = useState<Set<RequesterId>>(new Set());
  const [selectedId, setSelectedId] = useState<RequesterId | null>(null);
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

  function handleSelect(id: RequesterId) {
    setSelectedId(id);
    setHeard((current) => (current.has(id) ? current : new Set(current).add(id)));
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
        answer_data: null, // 聞いた順番などは保存しない（完了したことのみ記録する）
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

  const selected = selectedId ? REQUESTERS.find((r) => r.id === selectedId) ?? null : null;
  const canComplete = heard.size === REQUESTERS.length;

  return (
    <div>
      <h1>みんなに話を聞いてみよう</h1>
      <p className="user-mini-work__question">気になる人をクリックして話を聞いてみよう</p>

      <div className="hear-requests-mini-work__portraits">
        {REQUESTERS.map((requester) => (
          <button
            key={requester.id}
            type="button"
            className={[
              'hear-requests-mini-work__portrait',
              selectedId === requester.id ? 'hear-requests-mini-work__portrait--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => handleSelect(requester.id)}
          >
            <img src={CHARACTERS[requester.characterId].default} alt={requester.name} />
            {heard.has(requester.id) && (
              <span className="hear-requests-mini-work__check" aria-hidden="true">
                ✓
              </span>
            )}
            <span className="hear-requests-mini-work__label">{requester.name}</span>
          </button>
        ))}
      </div>

      {selected ? (
        <DialogueBox name={selected.name}>{selected.request}</DialogueBox>
      ) : (
        <p className="hear-requests-mini-work__placeholder">人物をクリックすると、ここに話が表示されます</p>
      )}

      <div className="user-actions">
        <Button onClick={() => void handleFinish()} disabled={!canComplete || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
