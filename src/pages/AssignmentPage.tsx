import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { Button } from '../user/components/Button';

interface AssignmentItem {
  id: string;
  title: string;
  phase: { name: string } | null;
}

interface AssignmentRecord {
  lesson_item_id: string;
  google_doc_url: string | null;
  submitted_at: string | null;
  certification_status: 'not_certified' | 'certified';
}

interface AssignmentCard {
  lessonItemId: string;
  title: string;
  phaseName: string;
  googleDocUrl: string;
  submittedAt: string | null;
  certificationStatus: 'not_certified' | 'certified';
}

export function AssignmentPage() {
  const { session } = useAuth();
  const [cards, setCards] = useState<AssignmentCard[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!session) return;

    const [itemsRes, recordsRes] = await Promise.all([
      supabase
        .from('lesson_items')
        .select('id, title, phase:phases(name)')
        .eq('is_assignment', true),
      supabase
        .from('assignments')
        .select('lesson_item_id, google_doc_url, submitted_at, certification_status')
        .eq('user_id', session.user.id),
    ]);

    if (itemsRes.error || recordsRes.error) {
      setLoadError('課題の取得に失敗しました。');
      return;
    }

    const items = itemsRes.data as unknown as AssignmentItem[];
    const records = recordsRes.data as unknown as AssignmentRecord[];
    const recordByItemId = new Map(records.map((record) => [record.lesson_item_id, record]));

    setCards(
      items.map((item) => {
        const record = recordByItemId.get(item.id);
        return {
          lessonItemId: item.id,
          title: item.title,
          phaseName: item.phase?.name ?? '',
          googleDocUrl: record?.google_doc_url ?? '',
          submittedAt: record?.submitted_at ?? null,
          certificationStatus: record?.certification_status ?? 'not_certified',
        };
      }),
    );
  }, [session]);

  useEffect(() => {
    void load();
  }, [load]);

  function handleUrlChange(lessonItemId: string, url: string) {
    setCards((current) =>
      current
        ? current.map((card) =>
            card.lessonItemId === lessonItemId ? { ...card, googleDocUrl: url } : card,
          )
        : current,
    );
  }

  async function handleSubmit(card: AssignmentCard) {
    if (!session) return;
    setSavingId(card.lessonItemId);

    await supabase.from('assignments').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: card.lessonItemId,
        google_doc_url: card.googleDocUrl || null,
        submitted_at: new Date().toISOString(),
        review_status: 'submitted',
      },
      { onConflict: 'user_id,lesson_item_id' },
    );

    setSavingId(null);
    await load();
  }

  return (
    <div>
      <h1>課題</h1>

      <p className="user-info-box">
        課題はGoogleドキュメントで作成し、完成したらDiscordでAdminに送付してください。
        送付が終わったら、下のリンク欄に記録して「送付済みにする」を押しておくと、自分の提出状況を確認できます（認定の判断はAdminが行います）。
      </p>

      {loadError && <p role="alert">{loadError}</p>}
      {!loadError && cards === null && <p>読み込み中...</p>}
      {!loadError && cards !== null && cards.length === 0 && (
        <p>現在、提出可能な課題はありません。</p>
      )}

      {cards?.map((card) => (
        <div key={card.lessonItemId} className="user-assignment-card">
          <div className="user-assignment-card__phase">{card.phaseName}</div>
          <h2>{card.title}</h2>

          <div className="user-assignment-card__badges">
            {card.submittedAt ? (
              <span className="user-status-badge user-status-badge--done">
                <span aria-hidden="true">〇</span> 提出済み
              </span>
            ) : (
              <span className="user-status-badge user-status-badge--none">未提出</span>
            )}
            {card.certificationStatus === 'certified' ? (
              <span className="user-status-badge user-status-badge--done">
                <span aria-hidden="true">〇</span> 認定済み
              </span>
            ) : (
              <span className="user-status-badge user-status-badge--none">未認定</span>
            )}
          </div>

          <div className="user-field">
            <label htmlFor={`doc-url-${card.lessonItemId}`}>
              Googleドキュメントのリンク（任意）
            </label>
            <input
              id={`doc-url-${card.lessonItemId}`}
              type="url"
              placeholder="https://docs.google.com/..."
              value={card.googleDocUrl}
              onChange={(event) => handleUrlChange(card.lessonItemId, event.target.value)}
            />
          </div>

          <Button
            onClick={() => void handleSubmit(card)}
            disabled={savingId === card.lessonItemId}
          >
            {savingId === card.lessonItemId
              ? '送信中...'
              : card.submittedAt
                ? '送付情報を更新する'
                : 'Discordに送付済みにする'}
          </Button>
        </div>
      ))}
    </div>
  );
}
