import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { Card } from '../admin/components/Card';
import { Badge } from '../admin/components/Badge';
import { Button } from '../admin/components/Button';
import { ConfirmModal } from '../admin/components/ConfirmModal';

interface PhaseInfo {
  id: string;
  name: string;
  phase_number: number;
}

interface UserInfo {
  id: string;
  email: string | null;
  display_name: string | null;
}

interface AssignmentRow {
  id: string;
  submitted_at: string | null;
  review_status: 'not_submitted' | 'submitted' | 'reviewed';
  certification_status: 'not_certified' | 'certified';
  submitter: { email: string | null; display_name: string | null } | null;
  lesson_item: {
    title: string;
    phase: { name: string } | null;
  } | null;
}

const REVIEW_STATUS_LABEL: Record<AssignmentRow['review_status'], string> = {
  not_submitted: '未提出',
  submitted: '添削待ち',
  reviewed: '添削済み',
};

const REVIEW_STATUS_BADGE: Record<AssignmentRow['review_status'], 'done' | 'pending' | 'none'> = {
  not_submitted: 'none',
  submitted: 'pending',
  reviewed: 'done',
};

export function ProgressManagePage() {
  const { session } = useAuth();

  const [phases, setPhases] = useState<PhaseInfo[] | null>(null);
  const [phaseItemCounts, setPhaseItemCounts] = useState<Record<string, number>>({});
  const [users, setUsers] = useState<UserInfo[] | null>(null);
  const [completedCounts, setCompletedCounts] = useState<
    Record<string, Record<string, number>>
  >({});

  const [assignments, setAssignments] = useState<AssignmentRow[] | null>(null);
  const [search, setSearch] = useState('');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [revokeTarget, setRevokeTarget] = useState<AssignmentRow | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function loadSummary() {
    const [phasesRes, itemsRes, usersRes, progressRes] = await Promise.all([
      supabase.from('phases').select('id, name, phase_number').order('phase_number'),
      supabase.from('lesson_items').select('id, phase_id').eq('is_assignment', false),
      supabase
        .from('users')
        .select('id, email, display_name')
        .eq('role', 'user')
        .order('created_at'),
      supabase
        .from('progress')
        .select('user_id, lesson_item:lesson_items(phase_id)')
        .eq('status', 'completed'),
    ]);

    if (phasesRes.error || itemsRes.error || usersRes.error || progressRes.error) {
      setLoadError('進捗サマリーの取得に失敗しました。');
      return;
    }

    setPhases(phasesRes.data);
    setUsers(usersRes.data);

    // 章ごとの全体数は、話とミニワークだけで数える（課題はprogressに完了が記録されず、
    // 認定は下の課題一覧で別に管理するため。進捗と課題の認定は別軸。仕様書4.3）
    const itemCounts: Record<string, number> = {};
    for (const item of itemsRes.data) {
      itemCounts[item.phase_id] = (itemCounts[item.phase_id] ?? 0) + 1;
    }
    setPhaseItemCounts(itemCounts);

    const counts: Record<string, Record<string, number>> = {};
    for (const row of progressRes.data as unknown as {
      user_id: string;
      lesson_item: { phase_id: string } | null;
    }[]) {
      const phaseId = row.lesson_item?.phase_id;
      if (!phaseId) continue;
      counts[row.user_id] ??= {};
      counts[row.user_id][phaseId] = (counts[row.user_id][phaseId] ?? 0) + 1;
    }
    setCompletedCounts(counts);
  }

  async function loadAssignments() {
    const { data, error } = await supabase
      .from('assignments')
      .select(
        'id, submitted_at, review_status, certification_status, submitter:users!assignments_user_id_fkey(email, display_name), lesson_item:lesson_items(title, phase:phases(name))',
      )
      .order('submitted_at', { ascending: false });

    if (error) {
      setLoadError('課題一覧の取得に失敗しました。');
      return;
    }
    setAssignments(data as unknown as AssignmentRow[]);
  }

  useEffect(() => {
    void loadSummary();
    void loadAssignments();
  }, []);

  const filteredAssignments = useMemo(() => {
    if (!assignments) return null;
    const keyword = search.trim().toLowerCase();
    if (!keyword) return assignments;
    return assignments.filter(
      (row) =>
        row.submitter?.email?.toLowerCase().includes(keyword) ||
        row.submitter?.display_name?.toLowerCase().includes(keyword) ||
        row.lesson_item?.title.toLowerCase().includes(keyword),
    );
  }, [assignments, search]);

  async function handleCertify(assignment: AssignmentRow) {
    if (!session) return;
    setPendingId(assignment.id);
    setActionError(null);

    const { error } = await supabase
      .from('assignments')
      .update({
        certification_status: 'certified',
        certified_at: new Date().toISOString(),
        certified_by: session.user.id,
      })
      .eq('id', assignment.id);

    setPendingId(null);

    if (error) {
      setActionError('認定に失敗しました。');
      return;
    }
    await loadAssignments();
  }

  async function handleRevoke() {
    if (!revokeTarget) return;
    setPendingId(revokeTarget.id);
    setActionError(null);

    const { error } = await supabase
      .from('assignments')
      .update({
        certification_status: 'not_certified',
        certified_at: null,
        certified_by: null,
      })
      .eq('id', revokeTarget.id);

    setRevokeTarget(null);
    setPendingId(null);

    if (error) {
      setActionError('認定の取り消しに失敗しました。');
      return;
    }
    await loadAssignments();
  }

  return (
    <div>
      <Card style={{ marginBottom: 'var(--admin-space-lg)' }}>
        <h2 style={{ marginTop: 0 }}>フェーズ別進捗状況</h2>

        {loadError && <p role="alert">{loadError}</p>}

        {!loadError && phases && users && (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  {phases.map((phase) => (
                    <th key={phase.id}>{phase.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr>
                    <td colSpan={phases.length + 1} className="admin-empty-state">
                      Userがいません。
                    </td>
                  </tr>
                )}
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="admin-table__strong">
                      {user.display_name ?? user.email}
                    </td>
                    {phases.map((phase) => {
                      const total = phaseItemCounts[phase.id] ?? 0;
                      const completed = completedCounts[user.id]?.[phase.id] ?? 0;
                      return (
                        <td key={phase.id}>
                          {total === 0 ? '-' : `${completed}/${total}`}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <h2 style={{ marginTop: 0 }}>課題の添削・認定</h2>

        <div className="admin-field" style={{ maxWidth: 280 }}>
          <label htmlFor="assignment-search">検索（User・課題名）</label>
          <input
            id="assignment-search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {actionError && <p className="admin-error-text">{actionError}</p>}

        {!loadError && filteredAssignments && filteredAssignments.length === 0 && (
          <p className="admin-empty-state">該当する課題がありません。</p>
        )}

        {!loadError && filteredAssignments && filteredAssignments.length > 0 && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>フェーズ</th>
                <th>課題</th>
                <th>提出日時</th>
                <th>添削状況</th>
                <th>認定状況</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssignments.map((row) => (
                <tr key={row.id}>
                  <td className="admin-table__strong">
                    {row.submitter?.display_name ?? row.submitter?.email ?? '(不明)'}
                  </td>
                  <td>{row.lesson_item?.phase?.name ?? '-'}</td>
                  <td>{row.lesson_item?.title ?? '(不明な課題)'}</td>
                  <td>
                    {row.submitted_at
                      ? new Date(row.submitted_at).toLocaleString('ja-JP')
                      : '-'}
                  </td>
                  <td>
                    <Badge variant={REVIEW_STATUS_BADGE[row.review_status]}>
                      {REVIEW_STATUS_LABEL[row.review_status]}
                    </Badge>
                  </td>
                  <td>
                    {row.certification_status === 'certified' ? (
                      <Badge variant="done">認定済み</Badge>
                    ) : (
                      <Badge variant="none">未認定</Badge>
                    )}
                  </td>
                  <td>
                    {row.certification_status === 'certified' ? (
                      <Button
                        variant="danger"
                        disabled={pendingId === row.id}
                        onClick={() => setRevokeTarget(row)}
                      >
                        認定を取り消す
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        disabled={pendingId === row.id || !row.submitted_at}
                        onClick={() => void handleCertify(row)}
                      >
                        認定する
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {revokeTarget && (
        <ConfirmModal
          title="認定を取り消しますか？"
          description={`${
            revokeTarget.submitter?.display_name ?? revokeTarget.submitter?.email
          }さんの「${revokeTarget.lesson_item?.title ?? ''}」の認定状態を取り消します。`}
          confirmLabel="取り消す"
          onConfirm={() => void handleRevoke()}
          onCancel={() => setRevokeTarget(null)}
          confirmDisabled={pendingId === revokeTarget.id}
        />
      )}
    </div>
  );
}
