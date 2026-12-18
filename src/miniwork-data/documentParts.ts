// 1-4「資料を整えよう」の設問（原本: docs/ミニワークの集約.md 1-4）。
export type ReferenceKey = 'Who' | 'What' | 'When' | 'Where' | 'Why' | 'How';

export interface ReferenceInfoEntry {
  key: ReferenceKey;
  label: string;
  value: string;
}

export interface DocumentPart {
  label: string;
  optionA: string;
  optionB: string;
  correctOption: 'A' | 'B';
  referenceKey: ReferenceKey;
}

export const DOCUMENT_REFERENCE_INFO: ReferenceInfoEntry[] = [
  { key: 'Who', label: 'Who', value: '部長会議で見る人たち' },
  { key: 'What', label: 'What', value: '先月の営業数値' },
  { key: 'When', label: 'When', value: '明日の朝礼までに' },
  { key: 'Where', label: 'Where', value: '社内向け(社外には出さない)' },
  { key: 'Why', label: 'Why', value: '会議で数字をパッと把握してもらうため' },
  { key: 'How', label: 'How', value: '細かい表よりグラフ+箇条書き' },
];

export const DOCUMENT_PARTS: DocumentPart[] = [
  {
    label: '見せ方',
    optionA: '細かい数字を全部表にする',
    optionB: 'グラフと要点の箇条書きにする',
    correctOption: 'B',
    referenceKey: 'How',
  },
  {
    label: '言葉遣い',
    optionA: '丁寧な社外向けの言い回し',
    optionB: '社内でいつも使う口語のまま',
    correctOption: 'B',
    referenceKey: 'Where',
  },
  {
    label: '範囲',
    optionA: '今年の数値を全部まとめる',
    optionB: '先月分だけに絞る',
    correctOption: 'B',
    referenceKey: 'What',
  },
  {
    label: '締め切りの扱い',
    optionA: '特に急がず、後で提出',
    optionB: '今日中に仕上げて明日の朝礼に間に合わせる',
    correctOption: 'B',
    referenceKey: 'When',
  },
];
