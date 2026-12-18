import { useEffect, useRef, useState, type ReactNode } from 'react';
import { markCompleted } from '../../lib/progressStore';
import { Button } from '../../user/components/Button';
import './ReflectionMiniWork.css';

export interface ReflectionChoice {
  id: string;
  label: string;
}

interface ReflectionMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
  title: string;
  question: string;
  // 画面上部の題材。完了後に見た目を変えたいとき（4-1で一覧表の行を強調する など）は関数で渡す
  subject?: ReactNode | ((state: { submitted: boolean }) => ReactNode);
  hint?: string;
  choices?: ReflectionChoice[]; // 指定したときだけラジオボタンを出す（3-8）
  choiceLegend?: string; // ラジオボタンの見出し
  textLabel: string; // テキストエリアの見出し
  referenceTitle: string; // 参考情報の見出し（「考え方の例」「想定解答」など）
  referenceLead?: string; // 参考情報の上に出す一言
  reference: ReactNode; // 参考情報の中身
}

// 「（必要なら選択して）自分の考えを自由記述 → 完了 → 参考情報（考え方の例・想定解答）を見て振り返る」
// 形式のミニワーク共通の画面（3-8、4-1・4-2でも使う想定）。正解・不正解はなく、内容のチェックもしない。
// 進捗は「完了」を押した時点で記録し、振り返りの画面の「次へ」でゲームへ戻る。
export function ReflectionMiniWork({
  itemKey,
  onComplete,
  title,
  question,
  subject,
  hint,
  choices,
  choiceLegend,
  textLabel,
  referenceTitle,
  referenceLead,
  reference,
}: ReflectionMiniWorkProps) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false); // 完了済み（振り返りの画面）か

  const referenceRef = useRef<HTMLElement>(null);

  // 振り返りの画面に切り替わったら、参考情報までスクロールする
  useEffect(() => {
    if (submitted) {
      referenceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [submitted]);

  function handleSubmit() {
    markCompleted(itemKey);
    setSubmitted(true);
  }

  // 選択肢があるときは選択済み、かつ理由に何か入力があれば完了できる（空白・改行だけは未入力として扱う）
  const canSubmit = (!choices || selectedChoiceId !== null) && text.trim() !== '';

  return (
    <div>
      <h1>{title}</h1>
      <p className="user-mini-work__question">{question}</p>

      {typeof subject === 'function' ? subject({ submitted }) : subject}
      {hint && <p className="reflection-mini-work__hint">ヒント：{hint}</p>}

      {choices && (
        <fieldset className="reflection-mini-work__choices">
          {choiceLegend && <legend className="reflection-mini-work__label">{choiceLegend}</legend>}
          <div className="reflection-mini-work__choice-list">
            {choices.map((choice) => (
              <label
                key={choice.id}
                className={[
                  'reflection-mini-work__choice',
                  selectedChoiceId === choice.id && 'reflection-mini-work__choice--selected',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <input
                  type="radio"
                  name={`reflection-choice-${itemKey}`}
                  value={choice.id}
                  checked={selectedChoiceId === choice.id}
                  disabled={submitted}
                  onChange={() => setSelectedChoiceId(choice.id)}
                />
                {choice.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="reflection-mini-work__text">
        <label htmlFor={`reflection-text-${itemKey}`} className="reflection-mini-work__label">
          {textLabel}
        </label>
        {/* 完了後も、参考情報と見比べられるように記入内容を残す（編集はできない） */}
        <textarea
          id={`reflection-text-${itemKey}`}
          className="user-textarea reflection-mini-work__textarea"
          value={text}
          readOnly={submitted}
          onChange={(event) => setText(event.target.value)}
        />
      </div>

      {submitted && (
        <section ref={referenceRef} className="reflection-mini-work__reference">
          {referenceLead && <p className="reflection-mini-work__reference-lead">{referenceLead}</p>}
          <h2 className="reflection-mini-work__reference-title">{referenceTitle}</h2>
          {reference}
        </section>
      )}

      <div className="user-actions">
        {!submitted ? (
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            完了
          </Button>
        ) : (
          <Button onClick={onComplete}>次へ</Button>
        )}
      </div>
    </div>
  );
}
