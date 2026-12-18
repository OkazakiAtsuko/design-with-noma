import { useState } from 'react';
import { markCompleted } from '../../lib/progressStore';
import { Button } from '../../user/components/Button';
import './OrigamiInstructionMiniWork.css';

interface OrigamiInstructionMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function OrigamiInstructionMiniWork({ itemKey, onComplete }: OrigamiInstructionMiniWorkProps) {
  const [text, setText] = useState('');

  function handleFinish() {
    markCompleted(itemKey);
    onComplete();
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
        <Button onClick={handleFinish} disabled={!canComplete}>
          完了
        </Button>
      </div>
    </div>
  );
}
