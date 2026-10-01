import type { CharacterId } from '../scenario/types';
import nomaImg from './game/characters/noma.png';
import doiImg from './game/characters/doi.png';
import joshiImg from './game/characters/joshi.png';
import genbaImg from './game/characters/genba.png';
import keiriImg from './game/characters/keiri.png';
import eigyoImg from './game/characters/eigyo.png';
import shachoImg from './game/characters/shacho.png';

// 立ち絵を小さな丸いアイコン（メニューの対話ボックスなど）に縮めて表示するときの調整値。
// 立ち絵は1200×1200で、キャラクターは中央付近に描かれ周りは透明な余白のため、拡大して余白を枠の外に出す。
// キャラクターごとに背の高さや位置が違うので、全身が丸に収まるように個別に決める。
export interface AvatarFit {
  scale: number; // 拡大率。キャラクターの全身の高さ（画像に対する割合）の逆数より少し小さくする
  offsetY: number; // 上下の位置（%）。キャラクターの中心が画像の中心より下にあるほどマイナスにする
}

interface CharacterAsset {
  default: string; // 立ち絵。表情差分導入時は expressions?: Record<string, string> を追加する
  avatarFit?: AvatarFit; // 省略時はDialogueBoxの既定値（scale 1.8、offsetY 0）
}

export const CHARACTERS: Record<CharacterId, CharacterAsset> = {
  noma: { default: nomaImg },
  doi: { default: doiImg, avatarFit: { scale: 1.8, offsetY: -2 } }, // 全身は画像の高さの約50%
  joshi: { default: joshiImg, avatarFit: { scale: 1.6, offsetY: -3 } }, // 約56%（しっぽを含む）
  genba: { default: genbaImg, avatarFit: { scale: 1.8, offsetY: 0 } }, // 約49%
  keiri: { default: keiriImg, avatarFit: { scale: 1.3, offsetY: -1 } }, // 約70%
  eigyo: { default: eigyoImg, avatarFit: { scale: 1.25, offsetY: 1 } }, // 約72%（長い耳を含む）
  shacho: { default: shachoImg, avatarFit: { scale: 1.45, offsetY: 0 } }, // 約62%
};
