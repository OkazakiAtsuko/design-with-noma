// 1-3「5W1Hを選択しよう」の設問（原本: docs/ミニワークの集約.md 1-3）。
export interface FiveW1HQuestion {
  text: string;
  answer: string;
}

export const FIVE_W1H_CHOICES: string[] = ['When', 'Where', 'Who', 'What', 'Why', 'How'];

export const FIVE_W1H_QUESTIONS: FiveW1HQuestion[] = [
  { text: 'これは、いつまでに必要ですか？', answer: 'When' },
  { text: 'この資料は、最終的に誰が見るものですか？', answer: 'Who' },
  { text: 'この資料は、なぜ使うんですか？', answer: 'Why' },
  { text: '具体的に、どの部分を直せばいいですか？', answer: 'What' },
  { text: '箇条書きにするとか、図を入れるとか、どんな形に仕上げればいいですか？', answer: 'How' },
  { text: 'これは、社内向けですか？社外向けですか？', answer: 'Where' },
];
