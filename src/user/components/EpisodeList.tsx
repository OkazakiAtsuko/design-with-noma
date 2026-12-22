import { EpisodeRow, type EpisodeState } from './EpisodeRow';

export interface EpisodeViewModel {
  id: string;
  title: string;
  state: EpisodeState;
  memo: string; // メモのない話は空文字
}

interface EpisodeListProps {
  episodes: EpisodeViewModel[];
  onPlayEpisode: (lessonItemId: string) => void;
  onOpenMemo: (episode: EpisodeViewModel) => void;
}

export function EpisodeList({ episodes, onPlayEpisode, onOpenMemo }: EpisodeListProps) {
  return (
    <div className="user-episode-list">
      {episodes.map((episode) => (
        <EpisodeRow
          key={episode.id}
          title={episode.title}
          state={episode.state}
          onPlay={
            episode.state === 'locked' ? undefined : () => onPlayEpisode(episode.id)
          }
          onOpenMemo={
            episode.state === 'completed' && episode.memo ? () => onOpenMemo(episode) : undefined
          }
        />
      ))}
    </div>
  );
}
