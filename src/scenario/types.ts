export type CharacterId = 'noma' | 'doi' | 'joshi' | 'genba' | 'keiri' | 'eigyo' | 'shacho'; // 立ち絵の画像ファイル名と一致させること

export type CharacterPosition = 'left' | 'center' | 'right';

// 画面上に登場させるキャラクター1体分の情報
export interface SceneCharacter {
  id: CharacterId;
  position: CharacterPosition;
  // 表情差分は今回スコープ外。将来 expression?: string を追加できるよう予約。
}

export type BackgroundKey = 'office_asa' | 'erebe-ta';

// シナリオ1行分（1メッセージ）
export interface ScenarioLine {
  speaker: CharacterId | null; // null = ナレーション（地の文）。誰も暗転しない
  text: string;
  background?: BackgroundKey; // 省略時は直前の行の値を引き継ぐ
  characters?: SceneCharacter[]; // 省略時は直前の行の値を引き継ぐ
  // この行の表示後、「つぎへ」でミニワーク（MiniWorkPageの対応表のキー。例: '1-1'）へ遷移する。
  // ミニワーク完了後は本エピソードの次の行から再開する。背景/charactersと違い引き継がない。
  miniWork?: string;
}

export interface Episode {
  id: string; // 例: "3-3"
  phase: number; // 1〜5
  title: string;
  // 話の最後とメニュー画面に表示する「Noma's Memo」の本文（見出しは含めない）。
  // 空行がゲーム画面でのページの区切りになる。メモのない話は空文字にする
  memo: string;
  lines: ScenarioLine[];
}
