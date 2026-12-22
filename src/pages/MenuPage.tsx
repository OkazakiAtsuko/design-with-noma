import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CHARACTERS } from '../assets/characters';
import { EPISODE_ITEMS, MINI_WORK_KEYS, PHASES, type EpisodeItem, type Phase } from '../data/curriculum';
import { listCompletedKeys } from '../lib/progressStore';
import { DialogueBox } from '../user/components/DialogueBox';
import { MemoModal } from '../user/components/MemoModal';
import { MENU_GREETINGS } from '../user/menuGreetings';
import { ProgressBar } from '../user/components/ProgressBar';
import type { EpisodeViewModel } from '../user/components/EpisodeList';
import { PhaseAccordionItem, type PhaseAccordionData, type PhaseStatus } from '../user/components/PhaseAccordion';

function episodesOf(phase: Phase): EpisodeItem[] {
  return EPISODE_ITEMS.filter((item) => item.phase === phase.number);
}

// 全フェーズ分の表示データを、phase_number順に依存させながら組み立てる。
// 各フェーズの状態は必ず「completed(前段)→current(1つだけ)→locked(後段)」の順になる。
// 話がまだ1件もないフェーズもlocked扱いにする。
function buildPhaseAccordionData(completedKeys: Set<string>): PhaseAccordionData[] {
  let currentAssigned = false;

  return PHASES.map((phase) => {
    const phaseEpisodes = episodesOf(phase);

    const hasEpisodes = phaseEpisodes.length > 0;
    const isComplete = hasEpisodes && phaseEpisodes.every((item) => completedKeys.has(item.itemKey));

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
      if (completedKeys.has(item.itemKey)) {
        return { id: item.itemKey, title: item.title, memo: item.memo, state: 'completed' as const };
      }
      if (!currentEpisodeAssigned) {
        currentEpisodeAssigned = true;
        return { id: item.itemKey, title: item.title, memo: item.memo, state: 'current' as const };
      }
      return { id: item.itemKey, title: item.title, memo: item.memo, state: 'locked' as const };
    });

    return {
      id: String(phase.number),
      name: phase.name,
      status,
      completed: phaseEpisodes.filter((item) => completedKeys.has(item.itemKey)).length,
      total: phaseEpisodes.length,
      episodes,
    };
  });
}

// ゲーム画面で話を読み終えてメニューへ戻るときに渡す情報
export interface MenuLocationState {
  finishedItemKey?: string; // 読み終えた話のitem_key（'1.5'など）
}

// 話を読み終えてメニューへ戻ったときに、開いておく章を決める。
// 章の最後の話を読み終えたなら、次の章を開く。
// そうでない（章の途中の話など）ときはnullを返し、今までどおり進行中の章を開く
function findFocusPhaseId(finishedItemKey: string | undefined): string | null {
  const finished = EPISODE_ITEMS.find((item) => item.itemKey === finishedItemKey);
  if (!finished) return null;

  const phaseIndex = PHASES.findIndex((phase) => phase.number === finished.phase);
  const phaseEpisodes = EPISODE_ITEMS.filter((item) => item.phase === finished.phase);
  if (phaseEpisodes.at(-1)?.itemKey !== finished.itemKey) return null;

  const nextPhase = PHASES[phaseIndex + 1];
  return nextPhase ? String(nextPhase.number) : null;
}

export function MenuPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const finishedItemKey = (location.state as MenuLocationState | null)?.finishedItemKey;
  const focusPhaseId = findFocusPhaseId(finishedItemKey);
  // メニューを表示するたびに、セリフをランダムに1つ選ぶ（表示中は変えない）
  const [greeting] = useState(() => MENU_GREETINGS[Math.floor(Math.random() * MENU_GREETINGS.length)]);
  // メモを表示中の話。メニューに重ねて表示するだけのため、URLには持たせない
  const [memoEpisode, setMemoEpisode] = useState<EpisodeViewModel | null>(null);

  const completedKeys = listCompletedKeys();
  const phases = buildPhaseAccordionData(completedKeys);

  // 全体の進捗は、話とミニワークの両方で数える
  const progressKeys = [...EPISODE_ITEMS.map((item) => item.itemKey), ...MINI_WORK_KEYS];
  const progressSummary = {
    completed: progressKeys.filter((key) => completedKeys.has(key)).length,
    total: progressKeys.length,
  };

  const percent =
    progressSummary.total > 0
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

      {phases.length > 0 && (
        <div className="user-phase-accordion-list">
          {phases.map((phase) => (
            <PhaseAccordionItem
              key={phase.id}
              phase={phase}
              // 話を読み終えて戻ったときは、その話に応じた章（次の章）だけを開いてそこまでスクロールする。
              // それ以外は、進行中の章を開く
              defaultOpen={focusPhaseId ? phase.id === focusPhaseId : phase.status === 'current'}
              focused={phase.id === focusPhaseId}
              onPlayEpisode={(itemKey) => navigate(`/game?ep=${itemKey}`)}
              onOpenMemo={setMemoEpisode}
            />
          ))}
        </div>
      )}

      {memoEpisode && (
        <MemoModal
          episodeTitle={memoEpisode.title}
          memo={memoEpisode.memo}
          onClose={() => setMemoEpisode(null)}
        />
      )}
    </div>
  );
}
