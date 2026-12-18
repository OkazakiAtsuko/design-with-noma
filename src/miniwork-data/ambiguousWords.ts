// 1-2「曖昧な言葉クリック」の設問（原本: docs/ミニワークの集約.md 1-2）。
export interface WordClickQuestion {
  segments: string[]; // 文節ごとに区切った配列。全文節がクリック可能。
  answerIndex: number; // segmentsのうち「曖昧な言葉」に該当するインデックス
  ambiguityType: string;
  reason: string;
}

export const AMBIGUOUS_WORD_QUESTIONS: WordClickQuestion[] = [
  {
    segments: ['新しい', 'ロゴ、', 'もう少し', 'おしゃれに', 'して', 'ください'],
    answerIndex: 3,
    ambiguityType: '感覚・主観系',
    reason: '人によって"おしゃれ"の基準が違う',
  },
  {
    segments: ['アンケートの', '回答は、', 'ある程度', '集まったら', '締め切って', 'ください'],
    answerIndex: 2,
    ambiguityType: '数量系',
    reason: '具体的に何件集まればいいのか分からない',
  },
  {
    segments: ['今回の', '件は、', '関係者', 'には', '共有して', 'おいて', 'ください'],
    answerIndex: 2,
    ambiguityType: '範囲系',
    reason: '誰が"関係者"に含まれるのか、人によって解釈が変わる',
  },
  {
    segments: ['サーバーの', '負荷は、', '定期的に', 'チェックして', 'ください'],
    answerIndex: 2,
    ambiguityType: '頻度・時間系',
    reason: '毎日なのか毎週なのか、頻度が決まっていない',
  },
  {
    segments: ['今日中に、', 'できるところまで', '進めて', 'おいて', 'ください'],
    answerIndex: 1,
    ambiguityType: '範囲系(達成度)',
    reason: 'どこまで進めれば"できた"ことになるのか基準がない',
  },
];
