import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './lib/authContext';
import { useAuth } from './lib/useAuth';
import { LoginPage } from './pages/LoginPage';
import { MenuPage } from './pages/MenuPage';
import { GamePage } from './pages/GamePage';
import { MiniWorkPage } from './pages/MiniWorkPage';
import { AssignmentPage } from './pages/AssignmentPage';
import { DashboardPage } from './pages/DashboardPage';
import { UserManagePage } from './pages/UserManagePage';
import { ProgressManagePage } from './pages/ProgressManagePage';
import { AdminLayout } from './admin/AdminLayout';
import { AdminShell } from './admin/AdminShell';
import { UserLayout } from './user/UserLayout';
import { UserShell } from './user/UserShell';

function RootRedirect() {
  const { session, role, loading } = useAuth();

  if (loading) {
    return <p>読み込み中...</p>;
  }
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  return <Navigate to={role === 'admin' ? '/dashboard' : '/menu'} replace />;
}

// Userの遷移可能画面（メニュー／ゲーム／ミニワーク／課題）専用ガード（仕様書5.2）
// 未ログインはログイン画面へ、Adminはダッシュボードへ逃がす
function RequireUser() {
  const { session, role, loading } = useAuth();

  if (loading) {
    return <p>読み込み中...</p>;
  }
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  if (role !== 'user') {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

// Adminの遷移可能画面（ダッシュボード／ユーザ管理／進捗管理）専用ガード（仕様書5.2）
// 未ログインはログイン画面へ、Userはメニューへ逃がす
function RequireAdmin() {
  const { session, role, loading } = useAuth();

  if (loading) {
    return <p>読み込み中...</p>;
  }
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  if (role !== 'admin') {
    return <Navigate to="/menu" replace />;
  }
  return <Outlet />;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootRedirect />} />

          <Route element={<UserLayout />}>
            <Route path="/login" element={<LoginPage />} />

            <Route element={<RequireUser />}>
              <Route element={<UserShell />}>
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/game" element={<GamePage />} />
                <Route path="/mini-work" element={<MiniWorkPage />} />
                <Route path="/assignment/:itemKey" element={<AssignmentPage />} />
              </Route>
            </Route>
          </Route>

          <Route element={<RequireAdmin />}>
            <Route element={<AdminLayout />}>
              <Route element={<AdminShell />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/users" element={<UserManagePage />} />
                <Route path="/progress" element={<ProgressManagePage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
