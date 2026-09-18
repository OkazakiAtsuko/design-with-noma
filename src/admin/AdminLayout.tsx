import { Outlet } from 'react-router-dom';
import './tokens.css';

// Admin画面（ダッシュボード/ユーザ管理/進捗管理）にのみDesign Tokenのスコープを与えるレイアウト。
// 認可チェックはRequireAdmin側の責務とし、ここではスタイルスコープの付与のみ行う。
export function AdminLayout() {
  return (
    <div className="admin-root">
      <Outlet />
    </div>
  );
}
