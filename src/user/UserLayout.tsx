import { Outlet } from 'react-router-dom';
import './tokens.css';

// 画面（メニュー/ゲーム/ミニワーク）にDesign Tokenのスコープを与えるレイアウト。
export function UserLayout() {
  return (
    <div className="user-root">
      <Outlet />
    </div>
  );
}
