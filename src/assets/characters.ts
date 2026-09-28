import type { CharacterId } from '../scenario/types';
import nomaImg from './game/characters/noma.png';
import doiImg from './game/characters/doi.png';
import joshiImg from './game/characters/joshi.png';
import genbaImg from './game/characters/genba.png';
import keiriImg from './game/characters/keiri.png';
import eigyoImg from './game/characters/eigyo.png';
import shachoImg from './game/characters/shacho.png';

interface CharacterAsset {
  default: string; // 立ち絵。表情差分導入時は expressions?: Record<string, string> を追加する
}

export const CHARACTERS: Record<CharacterId, CharacterAsset> = {
  noma: { default: nomaImg },
  doi: { default: doiImg },
  joshi: { default: joshiImg },
  genba: { default: genbaImg },
  keiri: { default: keiriImg },
  eigyo: { default: eigyoImg },
  shacho: { default: shachoImg },
};
