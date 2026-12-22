import { useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { EPISODE_ITEMS } from '../data/curriculum';
import { getResumeIndex, markCompleted, saveResumeIndex } from '../lib/progressStore';
import { Button } from '../user/components/Button';
import { EPISODES } from '../scenario/registry';
import type { BackgroundKey, CharacterId, Episode, SceneCharacter, ScenarioLine } from '../scenario/types';
import { BACKGROUNDS } from '../assets/backgrounds';
import { CHARACTERS } from '../assets/characters';
import { GameLogPanel } from './GameLogPanel';
import { GameTextSizeControl, type TextSize } from './GameTextSizeControl';
import type { MenuLocationState } from './MenuPage';
import './GamePage.css';

// メッセージウィンドウの文字サイズは端末側の表示設定のため、進捗とは別のキーで
// localStorageに保存する。
const TEXT_SIZE_STORAGE_KEY = 'noma-game-text-size';

function isTextSize(value: unknown): value is TextSize {
  return value === 'small' || value === 'medium' || value === 'large';
}

function loadTextSize(): TextSize {
  const stored = localStorage.getItem(TEXT_SIZE_STORAGE_KEY);
  return isTextSize(stored) ? stored : 'medium';
}

// メニュー画面から `/game?ep=<item_key>`（例: '1.1'）の形で遷移してくる想定。
// item_keyとシナリオ本体のepisodeId（例: '1-1'）の対応はdata/curriculum.tsが持つ。
const DEFAULT_ITEM_KEY = '1.1';

const CHARACTER_NAMES: Record<CharacterId, string> = {
  noma: '野間',
  doi: '土井',
  joshi: '上司',
  genba: '現場作業員',
  keiri: '経理',
  eigyo: '営業部長',
  shacho: '社長',
};

interface ResolvedLine {
  speaker: CharacterId | null;
  text: string;
  background: BackgroundKey;
  characters: SceneCharacter[];
  miniWork?: string;
}

// 話の最後に表示する「Noma's Memo」。本文はEpisode.memoだけで管理し、空行ごとに1ページ（1行）として表示する
function memoLines(episode: Episode): ScenarioLine[] {
  if (!episode.memo) return [];
  return episode.memo.split('\n\n').map((page) => ({ speaker: null, text: `Noma memo:\n${page}` }));
}

// background/charactersが省略された行は、直前の行の値を引き継ぐ（miniWorkはその行限りのため引き継がない）
function resolveLines(episode: Episode): ResolvedLine[] {
  let background: BackgroundKey | undefined;
  let characters: SceneCharacter[] = [];

  return [...episode.lines, ...memoLines(episode)].map((line: ScenarioLine) => {
    background = line.background ?? background;
    characters = line.characters ?? characters;
    if (!background) {
      throw new Error('シナリオの最初の行には background の指定が必要です');
    }
    return { speaker: line.speaker, text: line.text, background, characters, miniWork: line.miniWork };
  });
}

export function GamePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const requestedItemKey = searchParams.get('ep');
  const episodeItem =
    EPISODE_ITEMS.find((item) => item.itemKey === requestedItemKey) ??
    EPISODE_ITEMS.find((item) => item.itemKey === DEFAULT_ITEM_KEY)!;
  const itemKey = episodeItem.itemKey;
  const episodeId = episodeItem.episodeId;

  // 読みかけの話は続きから、未読・読了済みの話は最初から再生する。
  // 表示中の行はどの話のものかと組で持ち、別の話へ移ったとき（URLのepが変わったとき）は
  // その話の再開位置から表示する
  const [entryState, setEntryState] = useState<{ itemKey: string; index: number } | null>(null);
  const entryIndex = entryState?.itemKey === itemKey ? entryState.index : (getResumeIndex(itemKey) ?? 0);
  const [textSize, setTextSize] = useState<TextSize>(loadTextSize);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const logButtonRef = useRef<HTMLButtonElement>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  function handleChangeTextSize(size: TextSize) {
    setTextSize(size);
    localStorage.setItem(TEXT_SIZE_STORAGE_KEY, size);
  }

  const episode = EPISODES[episodeId];
  const lines = resolveLines(episode);
  // 話の行数が減ったなどで保存済みの再開位置が範囲外になった場合は、最初から表示する
  const safeEntryIndex = entryIndex < lines.length ? entryIndex : 0;
  const line = lines[safeEntryIndex];
  const isLastLine = safeEntryIndex >= lines.length - 1;
  // 話は一本道のため、ログは履歴として保持せず、現在位置までの行（表示中の行を含む）から求める。
  // ミニワークからの復帰や再読み込みの後も、そのまま話の最初から読み返せる
  const logLines = lines.slice(0, safeEntryIndex + 1).map(({ speaker, text }) => ({
    speakerName: speaker ? CHARACTER_NAMES[speaker] : null,
    text,
  }));

  // 別の画面へ移動するときは、進捗を保存してから移動する。保存できなかった場合は移動せずに知らせる
  // （移動先のメニューで次の話が解放されない・ミニワークから戻ったときに前から再開する、といったことを避けるため）。
  function saveAndNavigate(saved: boolean, to: string, state?: MenuLocationState) {
    if (!saved) {
      setSaveError('進捗を保存できませんでした。ブラウザの設定（保存領域）を確認して、もう一度ボタンを押してください。');
      return;
    }
    setSaveError(null);
    navigate(to, { state });
  }

  function handleNextLine() {
    if (isLastLine) {
      // メニューで、読み終えた話に応じて開く章を決めるため、読み終えた話を渡す
      saveAndNavigate(markCompleted(itemKey), '/menu', { finishedItemKey: itemKey });
      return;
    }
    const next = safeEntryIndex + 1;

    // この行にミニワークが紐づく場合、次の行を表示する前にミニワーク画面へ移動する。
    // ミニワーク完了後はこのエピソード（itemKey）に戻り、保存済みのnextから再開する。
    if (line.miniWork) {
      saveAndNavigate(
        saveResumeIndex(itemKey, next),
        `/mini-work?item=${encodeURIComponent(line.miniWork)}&returnItem=${encodeURIComponent(itemKey)}`,
      );
      return;
    }

    saveResumeIndex(itemKey, next);
    setEntryState({ itemKey, index: next });
  }

  return (
    <div>
      <div className="game-screen-bleed">
        <div className="game-screen">
          <div
            className="game-screen__background"
            style={{ backgroundImage: `url(${BACKGROUNDS[line.background]})` }}
          />

          <div className="game-screen__stage">
            {line.characters.map((character) => {
              const dimmed = line.speaker !== null && line.speaker !== character.id;
              return (
                <div
                  key={character.id}
                  className={`game-screen__character game-screen__character--${character.position}${dimmed ? ' game-screen__character--dimmed' : ''}`}
                >
                  <img src={CHARACTERS[character.id].default} alt={CHARACTER_NAMES[character.id]} />
                </div>
              );
            })}
          </div>

          {/* ログを開いている間は、キーボード操作でも「つぎへ」などを押せないようにする */}
          <div className="game-screen__message" inert={isLogOpen}>
            <button
              ref={logButtonRef}
              type="button"
              className="game-log-button"
              aria-label="ログを表示"
              aria-haspopup="dialog"
              aria-expanded={isLogOpen}
              onClick={() => setIsLogOpen(true)}
            >
              ☰
            </button>
            <GameTextSizeControl value={textSize} onChange={handleChangeTextSize} />
            <div className="game-screen__message-name">
              {line.speaker ? CHARACTER_NAMES[line.speaker] : ''}
            </div>
            <div className="game-screen__message-text" data-text-size={textSize}>
              {line.text}
            </div>
            <Button
              className="game-screen__next-btn"
              variant={isLastLine ? 'accent' : 'primary'}
              onClick={handleNextLine}
            >
              {isLastLine ? 'メニューにもどる' : 'つぎへ'}
            </Button>
          </div>

          {isLogOpen && (
            <GameLogPanel lines={logLines} onClose={() => setIsLogOpen(false)} returnFocusRef={logButtonRef} />
          )}
        </div>
      </div>

      {saveError && <p role="alert">{saveError}</p>}

      <div className="user-actions">
        <Link to="/menu" className="user-btn user-btn--secondary">
          もどる
        </Link>
      </div>
    </div>
  );
}
