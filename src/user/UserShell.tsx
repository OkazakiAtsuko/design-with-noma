import { Outlet } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import './UserShell.css';
import './components/userComponents.css';

// メニュー/ゲーム/ミニワーク/課題の4画面で共通のヘッダー（タイトル＋ログアウト）。
// 仕様書7.2の画面遷移図が定める限定的な繋がり（メニュー↔ゲーム↔ミニワーク、メニュー↔課題）を
// 尊重するため、参考デザインが提案する常時4タブのナビゲーションはあえて採用しない。
// 画面間の移動は各ページが遷移図に沿った文脈的なボタン・リンクとして個別に持つ。
export function UserShell() {
  const { signOut } = useAuth();

  return (
    <div className="user-shell">
      <header className="user-shell__header">
        <span className="user-shell__title">ノマ、設計はじめました。</span>
        <button
          type="button"
          className="user-shell__logout"
          onClick={() => void signOut()}
        >
          ログアウト
        </button>
      </header>
      <main className="user-shell__content">
        <Outlet />
      </main>
    </div>
  );
}
