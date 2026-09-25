import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { Button } from '../user/components/Button';
import './AssignmentPage.css';

interface AssignmentGuideContent {
  lead?: string;
  steps?: string[];
  buttonLabel?: string;
  url?: string;
}

interface LessonItemRow {
  id: string;
  title: string;
  phase: { name: string } | null;
  content: { brief?: string; guide?: AssignmentGuideContent } | null;
}

interface AssignmentRecord {
  google_doc_url: string | null;
  submitted_at: string | null;
  certification_status: 'not_certified' | 'certified';
}

interface AssignmentGuide {
  lead: string;
  steps: string[];
  buttonLabel: string;
  url: string | null;
}

interface AssignmentViewModel {
  lessonItemId: string;
  title: string;
  phaseName: string;
  brief: string | null;
  guide: AssignmentGuide | null;
  googleDocUrl: string;
  submittedAt: string | null;
  certificationStatus: 'not_certified' | 'certified';
}

// 課題は章（フェーズ）ごとに独立したページ。/assignment/:itemKey のitemKeyで
// 対象の課題（lesson_items.is_assignment=true の1行）を特定する。
export function AssignmentPage() {
  const { itemKey } = useParams<{ itemKey: string }>();
  const { session } = useAuth();
  const [assignment, setAssignment] = useState<AssignmentViewModel | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!session || !itemKey) return;

    const itemRes = await supabase
      .from('lesson_items')
      .select('id, title, phase:phases(name), content')
      .eq('item_key', itemKey)
      .eq('is_assignment', true)
      .maybeSingle();

    if (itemRes.error) {
      setLoadError('課題の取得に失敗しました。');
      return;
    }

    const item = itemRes.data as unknown as LessonItemRow | null;
    if (!item) {
      setAssignment(null);
      return;
    }

    const recordRes = await supabase
      .from('assignments')
      .select('google_doc_url, submitted_at, certification_status')
      .eq('user_id', session.user.id)
      .eq('lesson_item_id', item.id)
      .maybeSingle();

    if (recordRes.error) {
      setLoadError('課題の取得に失敗しました。');
      return;
    }

    const record = recordRes.data as unknown as AssignmentRecord | null;

    const guideContent = item.content?.guide;
    const hasGuide = Boolean(guideContent?.lead || guideContent?.steps?.length);
    const guide: AssignmentGuide | null = hasGuide
      ? {
          lead: guideContent?.lead ?? '',
          steps: guideContent?.steps ?? [],
          buttonLabel: guideContent?.buttonLabel ?? '開く',
          url: guideContent?.url ?? null,
        }
      : null;

    setAssignment({
      lessonItemId: item.id,
      title: item.title,
      phaseName: item.phase?.name ?? '',
      brief: item.content?.brief ?? null,
      guide,
      googleDocUrl: record?.google_doc_url ?? '',
      submittedAt: record?.submitted_at ?? null,
      certificationStatus: record?.certification_status ?? 'not_certified',
    });
  }, [session, itemKey]);

  useEffect(() => {
    void load();
  }, [load]);

  function handleUrlChange(url: string) {
    setAssignment((current) => (current ? { ...current, googleDocUrl: url } : current));
  }

  async function handleSubmit() {
    if (!session || !assignment) return;
    setSaving(true);

    await supabase.from('assignments').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: assignment.lessonItemId,
        google_doc_url: assignment.googleDocUrl || null,
        submitted_at: new Date().toISOString(),
        review_status: 'submitted',
      },
      { onConflict: 'user_id,lesson_item_id' },
    );

    setSaving(false);
    await load();
  }

  return (
    <div>
      <h1>課題</h1>

      {loadError && <p role="alert">{loadError}</p>}
      {!loadError && assignment === undefined && <p>読み込み中...</p>}
      {!loadError && assignment === null && <p>指定された課題が見つかりませんでした。</p>}

      {assignment && (
        <>
          <p className="user-info-box">
            課題に取り組んだら、その成果物のリンクをDiscordでAdminに送付してください。
            送付が終わったら、下のリンク欄に記録して「送付済みにする」を押しておくと、自分の提出状況を確認できます（認定の判断はAdminが行います）。
          </p>

          <div className="user-assignment-card">
            <div className="user-assignment-card__phase">{assignment.phaseName}</div>
            <h2>{assignment.title}</h2>

            <div className="user-assignment-card__badges">
              {assignment.submittedAt ? (
                <span className="user-status-badge user-status-badge--done">
                  <span aria-hidden="true">〇</span> 提出済み
                </span>
              ) : (
                <span className="user-status-badge user-status-badge--none">未提出</span>
              )}
              {assignment.certificationStatus === 'certified' ? (
                <span className="user-status-badge user-status-badge--done">
                  <span aria-hidden="true">〇</span> 認定済み
                </span>
              ) : (
                <span className="user-status-badge user-status-badge--none">未認定</span>
              )}
            </div>

            {assignment.brief && (
              <div className="user-assignment-brief">
                <p className="user-assignment-brief__label">お題</p>
                <p className="user-assignment-brief__text">{assignment.brief}</p>
              </div>
            )}

            {assignment.guide && (
              <div className="user-assignment-guide">
                {assignment.guide.lead && (
                  <p className="user-assignment-guide__lead">{assignment.guide.lead}</p>
                )}
                {assignment.guide.steps.length > 0 && (
                  <ol className="user-assignment-guide__steps">
                    {assignment.guide.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
                {assignment.guide.url && (
                  <a
                    href={assignment.guide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="user-btn user-btn--secondary"
                  >
                    {assignment.guide.buttonLabel}
                  </a>
                )}
              </div>
            )}

            <div className="user-field">
              <label htmlFor="doc-url">提出物のリンク（任意）</label>
              <input
                id="doc-url"
                type="url"
                placeholder="https://..."
                value={assignment.googleDocUrl}
                onChange={(event) => handleUrlChange(event.target.value)}
              />
            </div>

            <Button onClick={() => void handleSubmit()} disabled={saving}>
              {saving ? '送信中...' : assignment.submittedAt ? '送付情報を更新する' : 'Discordに送付済みにする'}
            </Button>
          </div>
        </>
      )}

      <div className="user-actions">
        <Link to="/menu" className="user-btn user-btn--secondary">
          もどる
        </Link>
      </div>
    </div>
  );
}
