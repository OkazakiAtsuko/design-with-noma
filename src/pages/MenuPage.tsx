import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CHARACTERS } from '../assets/characters';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { DialogueBox } from '../user/components/DialogueBox';
import { MENU_GREETINGS } from '../user/menuGreetings';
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

// ゲーム画面で話を読み終えてメニューへ戻るときに渡す情報
export interface MenuLocationState {
  finishedItemKey?: string; // 読み終えた話のitem_key（'1.5'など）
}

// 話を読み終えてメニューへ戻ったときに、開いておく章を決める。
// - 読み終えた話が、章の課題の直前の話（1.5・2.6・3.5など）なら、課題に進めるようその章を開く
// - 課題がその話より前にある／課題がない章で、章の最後の話を読み終えたなら、次の章を開く（4.5・5.6など）
// - どちらでもない（章の途中の話など）ときはnullを返し、今までどおり進行中の章を開く
function findFocusPhaseId(
  phases: PhaseRow[],
  lessonItems: LessonItemRow[],
  finishedItemKey: string | undefined,
): string | null {
  const finished = lessonItems.find((item) => item.item_key === finishedItemKey && isEpisodeItem(item));
  if (!finished) return null;

  const phaseEpisodes = lessonItems
    .filter((item) => item.phase_id === finished.phase_id && isEpisodeItem(item))
    .sort((a, b) => a.sort_order - b.sort_order);
  const assignmentItem = lessonItems.find((item) => item.phase_id === finished.phase_id && item.is_assignment);

  if (assignmentItem) {
    const episodesBeforeAssignment = phaseEpisodes.filter((item) => item.sort_order < assignmentItem.sort_order);
    if (episodesBeforeAssignment.at(-1)?.id === finished.id) return finished.phase_id;
  }

  if (phaseEpisodes.at(-1)?.id === finished.id) {
    const phaseIndex = phases.findIndex((phase) => phase.id === finished.phase_id);
    return phases[phaseIndex + 1]?.id ?? null;
  }

  return null;
}

export function MenuPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const finishedItemKey = (location.state as MenuLocationState | null)?.finishedItemKey;
  const [focusPhaseId, setFocusPhaseId] = useState<string | null>(null);
  // メニューを表示するたびに、セリフをランダムに1つ選ぶ（表示中は変えない）
  const [greeting] = useState(() => MENU_GREETINGS[Math.floor(Math.random() * MENU_GREETINGS.length)]);

  const [progressSummary, setProgressSummary] = useState<{
    completed: number;
    total: number;
  } | null>(null);
  const [phases, setPhases] = useState<PhaseAccordionData[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!session) return;

      const [phasesRes, itemsRes, progressRes] = await Promise.all([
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
      ]);

      if (phasesRes.error || itemsRes.error || progressRes.error) {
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

      // 全体の進捗は、話とミニワークだけで数える。課題は提出・認定をassignmentsで管理しており
      // progressに完了が記録されないため、分母に含めると全部読み終えても100%にならない
      // （進捗と課題の認定は別軸。仕様書4.3）
      const progressItems = lessonItems.filter((item) => !item.is_assignment);
      setProgressSummary({
        completed: progressItems.filter((item) => completedIds.has(item.id)).length,
        total: progressItems.length,
      });

      setFocusPhaseId(findFocusPhaseId(phaseRows, lessonItems, finishedItemKey));
      setPhases(buildPhaseAccordionData(phaseRows, lessonItems, completedIds));
    }

    void load();
  }, [session, finishedItemKey]);

  const percent =
    progressSummary && progressSummary.total > 0
      ? Math.round((progressSummary.completed / progressSummary.total) * 100)
      : 0;

  return (
    <div>
      <h1>メニュー</h1>

      <DialogueBox
        name={greeting.name}
        iconSrc={CHARACTERS[greeting.characterId].default}
        iconFit={CHARACTERS[greeting.characterId].avatarFit}
      >
        {greeting.text}
      </DialogueBox>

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
              // 話を読み終えて戻ったときは、その話に応じた章（課題のある章・次の章）だけを開いてそこまでスクロールする。
              // それ以外は、進行中の章を開く
              defaultOpen={focusPhaseId ? phase.id === focusPhaseId : phase.status === 'current'}
              focused={phase.id === focusPhaseId}
              onPlayEpisode={(itemKey) => navigate(`/game?ep=${itemKey}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
