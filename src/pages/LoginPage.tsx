import { useState, type SubmitEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { Button } from '../user/components/Button';
import '../user/components/userComponents.css';
import './LoginPage.css';

export function LoginPage() {
  const { session, role, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // セッション永続化により、リロード後もログイン済みならログイン画面を出さずに遷移させる
  if (!loading && session && role) {
    return <Navigate to={role === 'admin' ? '/dashboard' : '/menu'} replace />;
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setSubmitting(false);

    if (signInError) {
      setError('メールアドレスまたはパスワードが正しくありません。');
    }
    // 成功時はonAuthStateChangeでsession/roleが更新され、上のNavigateで遷移する
  }

  return (
    <div className="user-login-page">
      <div className="user-login-card">
        <h1>おかえりなさい</h1>

        <form onSubmit={handleSubmit}>
          <div className="user-field">
            <label htmlFor="email">メールアドレス</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="user-field">
            <label htmlFor="password">パスワード</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          {error && (
            <p className="user-error-text" role="alert">
              <span aria-hidden="true">×</span> {error}
            </p>
          )}
          <Button type="submit" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? 'ログイン中...' : 'ログイン'}
          </Button>
        </form>
      </div>
    </div>
  );
}
