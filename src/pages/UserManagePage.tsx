import { useEffect, useMemo, useState, type SubmitEvent } from 'react';
import { supabase } from '../lib/supabase';
import { createUser, setUserActive } from '../admin/api/adminUsersApi';
import { Card } from '../admin/components/Card';
import { Badge } from '../admin/components/Badge';
import { Button } from '../admin/components/Button';
import { ConfirmModal } from '../admin/components/ConfirmModal';

interface UserRow {
  id: string;
  email: string | null;
  display_name: string | null;
  is_active: boolean;
  created_at: string;
}

export function UserManagePage() {
  const [users, setUsers] = useState<UserRow[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [createError, setCreateError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const [pendingRowId, setPendingRowId] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] = useState<UserRow | null>(null);
  const [rowError, setRowError] = useState<string | null>(null);

  async function loadUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('id, email, display_name, is_active, created_at')
      .eq('role', 'user')
      .order('created_at', { ascending: false });

    if (error) {
      setLoadError('User一覧の取得に失敗しました。');
      return;
    }
    setLoadError(null);
    setUsers(data);
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!users) return null;
    const keyword = search.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter(
      (user) =>
        user.email?.toLowerCase().includes(keyword) ||
        user.display_name?.toLowerCase().includes(keyword),
    );
  }, [users, search]);

  async function handleCreateSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreateError(null);
    setCreating(true);

    const { error } = await createUser(newEmail, newPassword);

    setCreating(false);

    if (error) {
      setCreateError(error);
      return;
    }

    setNewEmail('');
    setNewPassword('');
    await loadUsers();
  }

  async function handleConfirmDisable() {
    if (!confirmTarget) return;
    setPendingRowId(confirmTarget.id);
    setRowError(null);

    const { error } = await setUserActive(confirmTarget.id, false);

    setConfirmTarget(null);
    setPendingRowId(null);

    if (error) {
      setRowError(error);
      return;
    }
    await loadUsers();
  }

  async function handleEnable(user: UserRow) {
    setPendingRowId(user.id);
    setRowError(null);

    const { error } = await setUserActive(user.id, true);

    setPendingRowId(null);

    if (error) {
      setRowError(error);
      return;
    }
    await loadUsers();
  }

  return (
    <div>
      <Card style={{ marginBottom: 'var(--admin-space-lg)' }}>
        <h2 style={{ marginTop: 0 }}>新規Userアカウントの発行</h2>
        <form onSubmit={handleCreateSubmit}>
          <div className="admin-field">
            <label htmlFor="new-email">メールアドレス</label>
            <input
              id="new-email"
              type="email"
              required
              value={newEmail}
              onChange={(event) => setNewEmail(event.target.value)}
            />
          </div>
          <div className="admin-field">
            <label htmlFor="new-password">初期パスワード（8文字以上）</label>
            <input
              id="new-password"
              type="text"
              required
              minLength={8}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
          </div>
          {createError && <p className="admin-error-text">{createError}</p>}
          <Button type="submit" disabled={creating}>
            {creating ? '作成中...' : 'アカウントを発行する'}
          </Button>
        </form>
      </Card>

      <Card>
        <h2 style={{ marginTop: 0 }}>User一覧</h2>

        <div className="admin-field" style={{ maxWidth: 280 }}>
          <label htmlFor="user-search">検索（メールアドレス・表示名）</label>
          <input
            id="user-search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loadError && <p role="alert">{loadError}</p>}
        {rowError && <p className="admin-error-text">{rowError}</p>}

        {!loadError && filteredUsers && filteredUsers.length === 0 && (
          <p className="admin-empty-state">該当するUserがいません。</p>
        )}

        {!loadError && filteredUsers && filteredUsers.length > 0 && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>メールアドレス</th>
                <th>表示名</th>
                <th>状態</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="admin-table__strong">{user.email}</td>
                  <td>{user.display_name ?? '-'}</td>
                  <td>
                    {user.is_active ? (
                      <Badge variant="done">有効</Badge>
                    ) : (
                      <Badge variant="none">無効</Badge>
                    )}
                  </td>
                  <td>
                    {user.is_active ? (
                      <Button
                        variant="danger"
                        disabled={pendingRowId === user.id}
                        onClick={() => setConfirmTarget(user)}
                      >
                        無効化
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        disabled={pendingRowId === user.id}
                        onClick={() => void handleEnable(user)}
                      >
                        有効化
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {confirmTarget && (
        <ConfirmModal
          title="アカウントを無効化しますか？"
          description={`${confirmTarget.display_name ?? confirmTarget.email}さんのアカウントを無効化します。無効化するとログインできなくなります。`}
          confirmLabel="無効化する"
          onConfirm={() => void handleConfirmDisable()}
          onCancel={() => setConfirmTarget(null)}
          confirmDisabled={pendingRowId === confirmTarget.id}
        />
      )}
    </div>
  );
}
