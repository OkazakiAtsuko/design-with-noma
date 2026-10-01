import { useEffect, useRef, useState } from 'react';
import { EpisodeList, type EpisodeViewModel } from './EpisodeList';
import { AssignmentCard } from './AssignmentCard';

export type PhaseStatus = 'current' | 'completed' | 'locked';

export interface PhaseAccordionData {
  id: string;
  name: string;
  status: PhaseStatus;
  completed: number;
  total: number;
  episodes: EpisodeViewModel[];
  // position: 課題カードの前に並べる話の数（課題のあとに続く話がある章では、話の総数より小さくなる）
  assignment: { itemKey: string; title: string; locked: boolean; position: number } | null;
}

interface PhaseAccordionItemProps {
  phase: PhaseAccordionData;
  defaultOpen: boolean;
  focused?: boolean; // trueの場合、表示したときにこの章までスクロールする（話を読み終えて戻ったとき）
  onPlayEpisode: (itemKey: string) => void;
}

// 章1件分の開閉。ロック中はヘッダーの開閉自体を無効化する（他の章の開閉状態とは独立）。
export function PhaseAccordionItem({ phase, defaultOpen, focused = false, onPlayEpisode }: PhaseAccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focused) {
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focused]);
  const locked = phase.status === 'locked';
  const expanded = !locked && open;

  // 課題カードを話一覧の途中（position番目の話の直後）に差し込むため、前後に分けて表示する
  const assignmentPosition = phase.assignment?.position ?? phase.episodes.length;
  const episodesBefore = phase.episodes.slice(0, assignmentPosition);
  const episodesAfter = phase.episodes.slice(assignmentPosition);

  return (
    <div ref={rootRef} className={`user-phase-accordion user-phase-accordion--${phase.status}`}>
      <h2 className="user-phase-accordion__heading">
        <button
          type="button"
          className="user-phase-accordion__header"
          disabled={locked}
          aria-expanded={expanded}
          onClick={locked ? undefined : () => setOpen((current) => !current)}
        >
          <span className="user-phase-accordion__title">
            {locked && (
              <span className="user-phase-accordion__lock" aria-hidden="true">
                🔒
              </span>
            )}
            <span>
              {phase.name}
              {locked && (
                <span className="user-phase-accordion__hint">前の章を完了すると開放されます</span>
              )}
            </span>
          </span>

          <span className="user-phase-accordion__meta">
            {phase.status === 'completed' && (
              <>
                <span aria-hidden="true">✓</span> {phase.completed} / {phase.total}話 完了
              </>
            )}
            {phase.status === 'current' && (
              <>
                {phase.completed} / {phase.total}話
              </>
            )}
            {!locked && (
              <span className="user-phase-accordion__chevron" aria-hidden="true">
                {open ? '▲' : '▼'}
              </span>
            )}
          </span>
        </button>
      </h2>

      {expanded && (
        <div className="user-phase-accordion__body">
          {episodesBefore.length > 0 && (
            <EpisodeList episodes={episodesBefore} onPlayEpisode={onPlayEpisode} />
          )}
          {phase.assignment && (
            <AssignmentCard
              itemKey={phase.assignment.itemKey}
              title={phase.assignment.title}
              locked={phase.assignment.locked}
            />
          )}
          {episodesAfter.length > 0 && (
            <EpisodeList episodes={episodesAfter} onPlayEpisode={onPlayEpisode} />
          )}
        </div>
      )}
    </div>
  );
}
