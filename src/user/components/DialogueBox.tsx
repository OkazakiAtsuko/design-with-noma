import type { ReactNode } from 'react';

interface DialogueBoxProps {
  name: string;
  children: ReactNode;
}

// ノベルパート・ログイン画面などで共通して使うキャラクターの対話ボックス。
export function DialogueBox({ name, children }: DialogueBoxProps) {
  return (
    <div className="user-dialogue">
      <div className="user-dialogue__avatar" aria-hidden="true" />
      <div>
        <div className="user-dialogue__name">{name}</div>
        <div className="user-dialogue__text">{children}</div>
      </div>
    </div>
  );
}
