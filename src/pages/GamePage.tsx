import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/useAuth';
import { Button } from '../user/components/Button';
import { EPISODES } from '../scenario/registry';
import type { BackgroundKey, CharacterId, Episode, SceneCharacter, ScenarioLine } from '../scenario/types';
import { BACKGROUNDS } from '../assets/backgrounds';
import { CHARACTERS } from '../assets/characters';
import { GameTextSizeControl, type TextSize } from './GameTextSizeControl';
import type { MenuLocationState } from './MenuPage';
import './GamePage.css';

// メッセージウィンドウの文字サイズは端末側の表示設定のため、DB(progress等)ではなく
// localStorageに保存する。ユーザーアカウントには紐付けない。
const TEXT_SIZE_STORAGE_KEY = 'noma-game-text-size';

function isTextSize(value: unknown): value is TextSize {
  return value === 'small' || value === 'medium' || value === 'large';
}

function loadTextSize(): TextSize {
  const stored = localStorage.getItem(TEXT_SIZE_STORAGE_KEY);
  return isTextSize(stored) ? stored : 'medium';
}

// 各フェーズの話（学習項目）。lesson_items.item_key（ドット区切り、メニュー画面の
// 話一覧が参照する）と、シナリオ本体のepisodeId（scenario/registry.ts）の対応表。
// メニュー画面から `/game?ep=<item_key>` の形で遷移してくる想定。
const ITEM_KEY_TO_EPISODE_ID: Record<string, string> = {
  '1.1': '1-1',
  '1.2': '1-2',
  '1.3': '1-3',
  '1.4': '1-4',
  '1.5': '1-5',
  '2.1': '2-1',
  '2.2': '2-2',
  '2.3': '2-3',
  '2.4': '2-4',
  '2.5': '2-5',
  '2.6': '2-6',
  '3.1': '3-1',
  '3.2': '3-2',
  '3.3': '3-3',
  '3.4': '3-4',
  '3.5': '3-5',
  '4.1': '4-1',
  '4.2': '4-2',
  '4.3': '4-3',
  '4.4': '4-4',
  '4.5': '4-5',
  '5.1': '5-1',
  '5.2': '5-2',
  '5.3': '5-3',
  '5.4': '5-4',
  '5.5': '5-5',
  '5.6': '5-6',
  '6.1': '6-1',
};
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

// background/charactersが省略された行は、直前の行の値を引き継ぐ（miniWorkはその行限りのため引き継がない）
function resolveLines(episode: Episode): ResolvedLine[] {
  let background: BackgroundKey | undefined;
  let characters: SceneCharacter[] = [];

  return episode.lines.map((line: ScenarioLine) => {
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
  const { session } = useAuth();
  const [searchParams] = useSearchParams();

  const requestedItemKey = searchParams.get('ep');
  const itemKey =
    requestedItemKey && ITEM_KEY_TO_EPISODE_ID[requestedItemKey] ? requestedItemKey : DEFAULT_ITEM_KEY;
  const episodeId = ITEM_KEY_TO_EPISODE_ID[itemKey];

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [entryIndex, setEntryIndex] = useState(0);
  const [textSize, setTextSize] = useState<TextSize>(loadTextSize);
  const [saving, setSaving] = useState(false); // 画面を移動する前の進捗の保存中か
  const [saveError, setSaveError] = useState<string | null>(null);

  function handleChangeTextSize(size: TextSize) {
    setTextSize(size);
    localStorage.setItem(TEXT_SIZE_STORAGE_KEY, size);
  }

  useEffect(() => {
    if (!session) return;
    setLoading(true);

    async function loadProgress() {
      const { data: lessonItem } = await supabase
        .from('lesson_items')
        .select('id')
        .eq('item_key', itemKey)
        .maybeSingle();

      if (!lessonItem) {
        setLoading(false);
        return;
      }
      setLessonItemId(lessonItem.id);

      const { data: progress } = await supabase
        .from('progress')
        .select('status, answer_data')
        .eq('user_id', session!.user.id)
        .eq('lesson_item_id', lessonItem.id)
        .maybeSingle();

      // 「見直す」（completed）は最初から、「つづきから」（in_progress）は続きから再生する
      if (progress?.status === 'in_progress') {
        const cursor = progress.answer_data as { entryIndex: number } | null;
        setEntryIndex(cursor?.entryIndex ?? 0);
      } else {
        setEntryIndex(0);
      }
      setLoading(false);
    }

    void loadProgress();
  }, [session, itemKey]);

  // 保存に成功したらtrueを返す（ログインしていない等で保存しなかった場合もtrue）
  async function saveProgress(nextEntryIndex: number | null, status: 'in_progress' | 'completed'): Promise<boolean> {
    if (!session || !lessonItemId) return true;
    const { error } = await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status,
        answer_data: nextEntryIndex !== null ? { entryIndex: nextEntryIndex } : null,
        ...(status === 'completed' ? { completed_at: new Date().toISOString() } : {}),
      },
      { onConflict: 'user_id,lesson_item_id' },
    );
    return !error;
  }

  if (loading) {
    return (
      <div>
        <p>読み込み中...</p>
      </div>
    );
  }

  const episode = EPISODES[episodeId];
  const lines = resolveLines(episode);
  const line = lines[entryIndex];
  const isLastLine = entryIndex >= lines.length - 1;

  // 別の画面へ移動するときは、進捗の保存が終わってから移動する。保存を待たずに移動すると、
  // 移動先（メニュー・ミニワークから戻ったゲーム画面）が保存前の進捗を読み込んでしまい、
  // 次の話が解放されない・同じミニワークの前から再開する、といったことが起きるため。
  async function saveAndNavigate(
    nextEntryIndex: number | null,
    status: 'in_progress' | 'completed',
    to: string,
    state?: MenuLocationState,
  ) {
    setSaving(true);
    setSaveError(null);
    const saved = await saveProgress(nextEntryIndex, status);
    setSaving(false);
    if (!saved) {
      setSaveError('進捗の保存に失敗しました。通信状態を確認して、もう一度ボタンを押してください。');
      return;
    }
    navigate(to, { state });
  }

  function handleNextLine() {
    if (isLastLine) {
      if (episode.nextAssignment) {
        // 課題の直前の話（4.4・5.5）は、メニューではなく課題ページへ進む
        void saveAndNavigate(null, 'completed', `/assignment/${encodeURIComponent(episode.nextAssignment)}`);
      } else {
        // メニューで、読み終えた話に応じて開く章を決めるため、読み終えた話を渡す
        void saveAndNavigate(null, 'completed', '/menu', { finishedItemKey: itemKey });
      }
      return;
    }
    const next = entryIndex + 1;

    // この行にミニワークが紐づく場合、次の行を表示する前にミニワーク画面へ移動する。
    // ミニワーク完了後はこのエピソード（itemKey）に戻り、保存済みのnextから再開する。
    if (line.miniWork) {
      void saveAndNavigate(
        next,
        'in_progress',
        `/mini-work?item=${encodeURIComponent(line.miniWork)}&returnItem=${encodeURIComponent(itemKey)}`,
      );
      return;
    }

    // 同じ画面で次の行を表示するだけのときは、保存を待たずに進める（テンポを優先する）
    void saveProgress(next, 'in_progress');
    setEntryIndex(next);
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

          <div className="game-screen__message">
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
              disabled={saving}
            >
              {saving
                ? '保存中...'
                : isLastLine
                  ? episode.nextAssignment
                    ? '課題へすすむ'
                    : 'メニューにもどる'
                  : 'つぎへ'}
            </Button>
          </div>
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
