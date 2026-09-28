import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { DialogueBox } from '../../user/components/DialogueBox';
import { REQUESTERS } from '../../miniwork-data/requesters';
import './SpecDraftMiniWork.css';

interface FeatureRow {
  id: string;
  name: string;
  description: string;
}

function createEmptyRow(): FeatureRow {
  return { id: crypto.randomUUID(), name: '', description: '' };
}

interface SpecDraftMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function SpecDraftMiniWork({ itemKey, onComplete }: SpecDraftMiniWorkProps) {
  const { session } = useAuth();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [rows, setRows] = useState<FeatureRow[]>(() => Array.from({ length: 3 }, createEmptyRow));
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

  function updateRow(id: string, field: 'name' | 'description', value: string) {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  }

  function addRow() {
    setRows((current) => [...current, createEmptyRow()]);
  }

  function removeRow(id: string) {
    setRows((current) => current.filter((row) => row.id !== id));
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
        answer_data: null, // 記入した仕様書の内容は保存しない（完了したことのみ記録する）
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

  const canComplete = rows.some((row) => row.name.trim() !== '' || row.description.trim() !== '');

  return (
    <div>
      <h1>パラダイスな仕様書を作成しよう</h1>
      <p className="user-mini-work__question">
        みんながハッピーで、チョベリグで、パラダイスな、ぜーんぶまとめた仕様書を作ろう！
      </p>

      <div className="spec-draft-mini-work__reference-panel">
        {REQUESTERS.map((requester) => (
          <div key={requester.id} className="spec-draft-mini-work__reference-item">
            <DialogueBox name={requester.name}>{requester.request}</DialogueBox>
          </div>
        ))}
      </div>

      <table className="spec-draft-mini-work__table">
        <thead>
          <tr>
            <th>機能名</th>
            <th>内容</th>
            <th aria-hidden="true" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id}>
              <td>
                <input
                  type="text"
                  value={row.name}
                  placeholder={index === 0 ? 'スマホ打刻' : undefined}
                  onChange={(event) => updateRow(row.id, 'name', event.target.value)}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={row.description}
                  placeholder={index === 0 ? '外出先からスマホで打刻できる' : undefined}
                  onChange={(event) => updateRow(row.id, 'description', event.target.value)}
                />
              </td>
              <td>
                <button
                  type="button"
                  className="spec-draft-mini-work__delete-btn"
                  aria-label={`${index + 1}行目を削除`}
                  onClick={() => removeRow(row.id)}
                >
                  ×
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="user-actions">
        <Button variant="secondary" type="button" onClick={addRow}>
          行を追加
        </Button>
      </div>

      <div className="user-actions">
        <Button onClick={() => void handleFinish()} disabled={!canComplete || saving}>
          {saving ? '記録中...' : '完了'}
        </Button>
      </div>
    </div>
  );
}
