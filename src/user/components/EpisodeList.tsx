import { EpisodeRow, type EpisodeState } from './EpisodeRow';

export interface EpisodeViewModel {
  id: string;
  title: string;
  state: EpisodeState;
}

interface EpisodeListProps {
  episodes: EpisodeViewModel[];
  onPlayEpisode: (lessonItemId: string) => void;
}

export function EpisodeList({ episodes, onPlayEpisode }: EpisodeListProps) {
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
        />
      ))}
    </div>
  );
}
