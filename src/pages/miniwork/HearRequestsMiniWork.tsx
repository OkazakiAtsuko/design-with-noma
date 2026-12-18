import { useState } from 'react';
import { markCompleted } from '../../lib/progressStore';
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
  const [heard, setHeard] = useState<Set<RequesterId>>(new Set());
  const [selectedId, setSelectedId] = useState<RequesterId | null>(null);

  function handleSelect(id: RequesterId) {
    setSelectedId(id);
    setHeard((current) => (current.has(id) ? current : new Set(current).add(id)));
  }

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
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
        <Button onClick={handleFinish} disabled={!canComplete}>
          完了
        </Button>
      </div>
    </div>
  );
}
