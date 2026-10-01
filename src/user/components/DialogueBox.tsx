import type { CSSProperties, ReactNode } from 'react';
import type { AvatarFit } from '../../assets/characters';

interface DialogueBoxProps {
  name: string;
  children: ReactNode;
  // 左の丸いアイコンに表示するキャラクターの立ち絵（メニューのセリフなど）。省略時は空の丸を表示する
  iconSrc?: string;
  // 立ち絵を丸に収めるための拡大率と上下の位置（assets/characters.tsのavatarFit）
  iconFit?: AvatarFit;
}

// ノベルパート・ログイン画面などで共通して使うキャラクターの対話ボックス。
export function DialogueBox({ name, children, iconSrc, iconFit }: DialogueBoxProps) {
  const fitStyle = iconFit
    ? ({ '--avatar-scale': iconFit.scale, '--avatar-offset-y': `${iconFit.offsetY}%` } as CSSProperties)
    : undefined;

  return (
    <div className="user-dialogue">
      <div className="user-dialogue__avatar" aria-hidden="true">
        {iconSrc && <img src={iconSrc} alt="" className="user-dialogue__avatar-img" style={fitStyle} />}
      </div>
      <div>
        <div className="user-dialogue__name">{name}</div>
        <div className="user-dialogue__text">{children}</div>
      </div>
    </div>
  );
}
