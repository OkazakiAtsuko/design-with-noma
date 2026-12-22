import { EPISODES } from '../scenario/registry';

// カリキュラムの構成（章・話・ミニワーク）。内容は利用者によらず固定のため、静的データとしてアプリに同梱する。

export interface Phase {
  number: number;
  name: string;
}

export const PHASES: readonly Phase[] = [
  { number: 1, name: '要件定義思考' },
  { number: 2, name: '論理・フロー思考' },
  { number: 3, name: '設計思考' },
  { number: 4, name: 'テスト思考' },
  { number: 5, name: '進捗管理思考' },
  { number: 6, name: '総合演習' },
];

// 話（シナリオ本編）。itemKeyはメニュー・URL（/game?ep=）・進捗の保存に使うドット区切りのキー（例: '1.1'）、
// episodeIdはシナリオ本体（scenario/registry.ts）のキー（例: '1-1'）。
// 並び順はscenario/registry.tsの登録順（＝章内で読む順）に従う。
export interface EpisodeItem {
  itemKey: string;
  episodeId: string;
  phase: number;
  title: string;
  memo: string; // メモのない話は空文字
}

export const EPISODE_ITEMS: readonly EpisodeItem[] = Object.values(EPISODES).map((episode) => ({
  itemKey: episode.id.replace('-', '.'),
  episodeId: episode.id,
  phase: episode.phase,
  title: episode.title,
  memo: episode.memo,
}));

// ミニワークのキー（docs/ミニワークの集約.md の番号）。全体の進捗率の分母に含める。
export const MINI_WORK_KEYS: readonly string[] = [
  '1-1', '1-2', '1-3', '1-4', '1-5', '1-6', '1-7', '1-8',
  '2-1', '2-2', '2-3', '2-4', '2-5', '2-6', '2-7', '2-8',
  '3-1', '3-2', '3-3', '3-4', '3-5', '3-6', '3-7', '3-8',
  '4-1', '4-2', '4-3', '4-4', '4-5',
  '5-1', '5-2', '5-3', '5-4',
];
