import { Outlet, useNavigate } from 'react-router-dom';
import { resetProgress } from '../lib/progressStore';
import './UserShell.css';
import './components/userComponents.css';

// メニュー/ゲーム/ミニワークの3画面で共通のヘッダー（タイトル＋進捗リセット）。
// 仕様書7.2の画面遷移図が定める限定的な繋がり（メニュー↔ゲーム↔ミニワーク）を
// 尊重するため、常時表示のタブナビゲーションはあえて採用しない。
// 画面間の移動は各ページが遷移図に沿った文脈的なボタン・リンクとして個別に持つ。
export function UserShell() {
  const navigate = useNavigate();

  function handleReset() {
    if (!window.confirm('これまでの進捗をすべて消して、最初からやり直しますか？')) return;
    resetProgress();
    navigate('/menu', { replace: true });
  }

  return (
    <div className="user-shell">
      <header className="user-shell__header">
        <span className="user-shell__title">ノマ、設計はじめました。</span>
        <button type="button" className="user-shell__reset" onClick={handleReset}>
          進捗をリセット
        </button>
      </header>
      <main className="user-shell__content">
        <Outlet />
      </main>
    </div>
  );
}
