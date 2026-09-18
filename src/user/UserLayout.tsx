import { Outlet } from 'react-router-dom';
import './tokens.css';

// ログイン画面（共通）とUser画面（メニュー/ゲーム/ミニワーク/課題）にのみ
// Design Tokenのスコープを与えるレイアウト。認可チェックはRequireUser側の責務とし、
// ここではスタイルスコープの付与のみ行う。
export function UserLayout() {
  return (
    <div className="user-root">
      <Outlet />
    </div>
  );
}
