import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { DialogueBox } from '../user/components/DialogueBox';
import { ProgressBar } from '../user/components/ProgressBar';
import type { EpisodeViewModel } from '../user/components/EpisodeList';
import { PhaseAccordionItem, type PhaseAccordionData, type PhaseStatus } from '../user/components/PhaseAccordion';

interface PhaseRow {
  id: string;
  name: string;
  phase_number: number;
}

interface LessonItemRow {
  id: string;
  item_key: string;
  phase_id: string;
  title: string;
  is_assignment: boolean;
  item_type: string;
  sort_order: number;
}

// 「話」として一覧・ロック判定の対象にするのは、シナリオ本編を表すview_only行のみ。
// 話の途中に挟まる個別ミニワーク（choice/dragdrop等）はここでは数えない。
function isEpisodeItem(item: LessonItemRow): boolean {
  return !item.is_assignment && item.item_type === 'view_only';
}

// 全フェーズ分の表示データを、phase_number順に依存させながら組み立てる。
// 各フェーズの状態は必ず「completed(前段)→current(1つだけ)→locked(後段)」の順になる。
// 話がまだ1件も投入されていないフェーズ（原稿未着手）もlocked扱いにする。
function buildPhaseAccordionData(
  phases: PhaseRow[],
  lessonItems: LessonItemRow[],
  completedIds: Set<string>,
): PhaseAccordionData[] {
  let currentAssigned = false;

  return phases.map((phase) => {
    const phaseEpisodes = lessonItems
      .filter((item) => item.phase_id === phase.id && isEpisodeItem(item))
      .sort((a, b) => a.sort_order - b.sort_order);

    const hasEpisodes = phaseEpisodes.length > 0;
    const isComplete = hasEpisodes && phaseEpisodes.every((item) => completedIds.has(item.id));

    let status: PhaseStatus;
    if (!hasEpisodes) {
      status = 'locked';
    } else if (isComplete) {
      status = 'completed';
    } else if (!currentAssigned) {
      status = 'current';
      currentAssigned = true;
    } else {
      status = 'locked';
    }

    let currentEpisodeAssigned = false;
    const episodes: EpisodeViewModel[] = phaseEpisodes.map((item) => {
      if (completedIds.has(item.id)) {
        return { id: item.item_key, title: item.title, state: 'completed' as const };
      }
      if (!currentEpisodeAssigned) {
        currentEpisodeAssigned = true;
        return { id: item.item_key, title: item.title, state: 'current' as const };
      }
      return { id: item.item_key, title: item.title, state: 'locked' as const };
    });

    const assignmentItem = lessonItems.find(
      (item) => item.phase_id === phase.id && item.is_assignment,
    );

    // 課題は、課題より前（sort_orderが小さい）の話をすべて読み終えたら開く。
    // 4章・5章のように課題のあとに続く話がある章では、その話を読む前に課題に挑戦できる。
    // 一覧でも課題カードをその位置（前の話の直後）に表示する。
    const episodesBeforeAssignment = assignmentItem
      ? phaseEpisodes.filter((item) => item.sort_order < assignmentItem.sort_order)
      : [];
    const assignmentLocked =
      !hasEpisodes || !episodesBeforeAssignment.every((item) => completedIds.has(item.id));

    return {
      id: phase.id,
      name: phase.name,
      status,
      completed: phaseEpisodes.filter((item) => completedIds.has(item.id)).length,
      total: phaseEpisodes.length,
      episodes,
      assignment: assignmentItem
        ? {
            itemKey: assignmentItem.item_key,
            title: assignmentItem.title,
            locked: assignmentLocked,
            position: episodesBeforeAssignment.length,
          }
        : null,
    };
  });
}

export function MenuPage() {
  const { session } = useAuth();
  const navigate = useNavigate();

  const [progressSummary, setProgressSummary] = useState<{
    completed: number;
    total: number;
  } | null>(null);
  const [phases, setPhases] = useState<PhaseAccordionData[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!session) return;

      const [phasesRes, itemsRes, progressRes, totalRes] = await Promise.all([
        supabase.from('phases').select('id, name, phase_number').order('phase_number'),
        supabase
          .from('lesson_items')
          .select('id, item_key, phase_id, title, is_assignment, item_type, sort_order')
          .order('sort_order'),
        supabase
          .from('progress')
          .select('lesson_item_id')
          .eq('user_id', session.user.id)
          .eq('status', 'completed'),
        supabase.from('lesson_items').select('id', { count: 'exact', head: true }),
      ]);

      if (phasesRes.error || itemsRes.error || progressRes.error || totalRes.error) {
        setLoadError('メニューの読み込みに失敗しました。');
        return;
      }

      const phaseRows = phasesRes.data as PhaseRow[];
      const lessonItems = itemsRes.data as LessonItemRow[];
      const completedIds = new Set(
        (progressRes.data as { lesson_item_id: string }[]).map(
          (row) => row.lesson_item_id,
        ),
      );

      setProgressSummary({
        completed: completedIds.size,
        total: totalRes.count ?? 0,
      });

      setPhases(buildPhaseAccordionData(phaseRows, lessonItems, completedIds));
    }

    void load();
  }, [session]);

  const percent =
    progressSummary && progressSummary.total > 0
      ? Math.round((progressSummary.completed / progressSummary.total) * 100)
      : 0;

  return (
    <div>
      <h1>メニュー</h1>

      <DialogueBox name="土井">今日も無理のないペースで進めていこう。</DialogueBox>

      <div className="user-progress-card">
        <div className="user-progress-card__label">全体の進捗</div>
        <ProgressBar value={percent} />
        <div className="user-progress-card__value">{percent}%</div>
      </div>

      {loadError && <p role="alert">{loadError}</p>}

      {!loadError && phases && phases.length > 0 && (
        <div className="user-phase-accordion-list">
          {phases.map((phase) => (
            <PhaseAccordionItem
              key={phase.id}
              phase={phase}
              defaultOpen={phase.status === 'current'}
              onPlayEpisode={(itemKey) => navigate(`/game?ep=${itemKey}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
