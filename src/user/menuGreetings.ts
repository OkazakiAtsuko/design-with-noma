import type { CharacterId } from '../scenario/types';

// メニュー画面の対話ボックスに、表示するたびにランダムに1つ選んで出すセリフ。
// 名前はゲーム画面（GamePageのCHARACTER_NAMES）と同じ表記にそろえる。
export interface MenuGreeting {
  characterId: CharacterId; // アイコンに使う立ち絵
  name: string;
  text: string;
}

export const MENU_GREETINGS: MenuGreeting[] = [
  { characterId: 'doi', name: '土井', text: '今日も無理のないペースで進めていこう。' },
  { characterId: 'eigyo', name: '営業部長', text: '今日も一日がんばりましょう！' },
  { characterId: 'genba', name: '現場作業員', text: '焦らず、ゆっくり、確実に' },
  { characterId: 'joshi', name: '上司', text: '無理せずマイペースに頑張ろう！' },
  { characterId: 'keiri', name: '経理', text: 'ちゃんと朝ごはんたべてきた？' },
  { characterId: 'shacho', name: '社長', text: '明日のゴルフに付き合ってくれる？' },
];
