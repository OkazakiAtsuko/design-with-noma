import type { CharacterId } from '../scenario/types';
import nomaImg from './game/characters/noma.png';
import doiImg from './game/characters/doi.png';

interface CharacterAsset {
  default: string; // 立ち絵。表情差分導入時は expressions?: Record<string, string> を追加する
}

export const CHARACTERS: Record<CharacterId, CharacterAsset> = {
  noma: { default: nomaImg },
  doi: { default: doiImg },
};
