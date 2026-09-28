import sticker1 from './game/stickers/sticker1.svg';
import sticker2 from './game/stickers/sticker2.svg';
import sticker3 from './game/stickers/sticker3.svg';
import sticker4 from './game/stickers/sticker4.svg';
import sticker5 from './game/stickers/sticker5.svg';

// 仮素材のため汎用名にしている。正式な「野間シール」素材が決まり次第、
// キー名・画像・STICKER_LABELSをまとめてリネームする。
export type StickerId = 'sticker1' | 'sticker2' | 'sticker3' | 'sticker4' | 'sticker5';

export const STICKERS: Record<StickerId, string> = {
  sticker1,
  sticker2,
  sticker3,
  sticker4,
  sticker5,
};

export const STICKER_IDS: StickerId[] = ['sticker1', 'sticker2', 'sticker3', 'sticker4', 'sticker5'];

export const STICKER_LABELS: Record<StickerId, string> = {
  sticker1: 'OKスタンプ',
  sticker2: 'びっくりマーク',
  sticker3: '星',
  sticker4: 'ハート',
  sticker5: '吹き出し',
};
