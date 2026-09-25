import { useEffect, useRef, useState } from 'react';

export type TextSize = 'small' | 'medium' | 'large';

const TEXT_SIZE_OPTIONS: { value: TextSize; label: string }[] = [
  { value: 'small', label: '小' },
  { value: 'medium', label: '中' },
  { value: 'large', label: '大' },
];

interface GameTextSizeControlProps {
  value: TextSize;
  onChange: (size: TextSize) => void;
}

// ゲーム画面のメッセージウィンドウ右上に常時表示する「Aa」ボタン。
// タップすると小・中・大のポップオーバーに切り替わり、選択すると自動で閉じる。
export function GameTextSizeControl({ value, onChange }: GameTextSizeControlProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  function handleSelect(size: TextSize) {
    onChange(size);
    setIsOpen(false);
  }

  return (
    <div className="game-text-size-control" ref={containerRef}>
      <button
        type="button"
        className="game-text-size-control__trigger"
        aria-label="文字サイズを変更"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        Aa
      </button>
      {isOpen && (
        <div className="game-text-size-control__popover" role="radiogroup" aria-label="文字サイズ">
          {TEXT_SIZE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={value === option.value}
              className={`game-text-size-control__option${
                value === option.value ? ' game-text-size-control__option--active' : ''
              }`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
