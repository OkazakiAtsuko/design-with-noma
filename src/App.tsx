import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MenuPage } from './pages/MenuPage';
import { GamePage } from './pages/GamePage';
import { MiniWorkPage } from './pages/MiniWorkPage';
import { UserLayout } from './user/UserLayout';
import { UserShell } from './user/UserShell';

// 遷移できる画面はメニュー／ゲーム／ミニワークのみ。ログインはなく、最初にメニューを開く
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<UserLayout />}>
          <Route element={<UserShell />}>
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/game" element={<GamePage />} />
            <Route path="/mini-work" element={<MiniWorkPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/menu" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
