import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import './AdminShell.css';
import './components/adminComponents.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'ダッシュボード' },
  { to: '/users', label: 'ユーザ管理' },
  { to: '/progress', label: '進捗管理' },
];

export function AdminShell() {
  const { session, signOut } = useAuth();
  const location = useLocation();
  const currentLabel = NAV_ITEMS.find((item) => item.to === location.pathname)?.label ?? '';

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">NOMA ADMIN</div>
        <nav>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `admin-sidebar__item${isActive ? ' admin-sidebar__item--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="admin-sidebar__item admin-sidebar__logout"
          onClick={() => void signOut()}
        >
          ログアウト
        </button>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <span>{currentLabel}</span>
          <span>{session?.user.email} ／ Admin</span>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
