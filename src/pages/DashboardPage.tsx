import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { StatCard } from '../admin/components/StatCard';
import { Card } from '../admin/components/Card';
import { Badge } from '../admin/components/Badge';

interface PendingAssignment {
  id: string;
  submitted_at: string | null;
  submitter: { email: string | null; display_name: string | null } | null;
  lesson_item: { title: string } | null;
}

interface DashboardStats {
  userCount: number;
  completedCount: number;
}

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [pendingAssignments, setPendingAssignments] = useState<
    PendingAssignment[] | null
  >(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      const [userCountRes, completedCountRes, pendingRes] = await Promise.all([
        supabase
          .from('users')
          .select('id', { count: 'exact', head: true })
          .eq('role', 'user'),
        supabase
          .from('progress')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'completed'),
        supabase
          .from('assignments')
          .select(
            'id, submitted_at, submitter:users!assignments_user_id_fkey(email, display_name), lesson_item:lesson_items(title)',
          )
          .eq('certification_status', 'not_certified')
          .not('submitted_at', 'is', null)
          .order('submitted_at', { ascending: true }),
      ]);

      if (!isMounted) return;

      const firstError =
        userCountRes.error ?? completedCountRes.error ?? pendingRes.error;
      if (firstError) {
        setError('データの取得に失敗しました。時間をおいて再度お試しください。');
        return;
      }

      setStats({
        userCount: userCountRes.count ?? 0,
        completedCount: completedCountRes.count ?? 0,
      });
      setPendingAssignments(pendingRes.data as unknown as PendingAssignment[]);
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <div className="admin-stat-grid">
        <StatCard
          label="登録User数"
          value={stats ? String(stats.userCount) : '—'}
        />
        <StatCard
          label="完了済み学習項目"
          value={stats ? String(stats.completedCount) : '—'}
        />
        <StatCard
          label="未認定の課題"
          value={pendingAssignments ? String(pendingAssignments.length) : '—'}
        />
      </div>

      <Card>
        <h2 style={{ marginTop: 0 }}>未認定の課題一覧</h2>

        {error && <p role="alert">{error}</p>}

        {!error && pendingAssignments && pendingAssignments.length === 0 && (
          <p className="admin-empty-state">未認定の課題はありません。</p>
        )}

        {!error && pendingAssignments && pendingAssignments.length > 0 && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>課題</th>
                <th>提出日時</th>
                <th>状態</th>
              </tr>
            </thead>
            <tbody>
              {pendingAssignments.map((assignment) => (
                <tr key={assignment.id}>
                  <td className="admin-table__strong">
                    {assignment.submitter?.display_name ??
                      assignment.submitter?.email ??
                      '(不明なUser)'}
                  </td>
                  <td>{assignment.lesson_item?.title ?? '(不明な課題)'}</td>
                  <td>
                    {assignment.submitted_at
                      ? new Date(assignment.submitted_at).toLocaleString('ja-JP')
                      : '-'}
                  </td>
                  <td>
                    <Badge variant="pending">添削待ち</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
