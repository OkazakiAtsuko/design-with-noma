// 項目ごとに判断して答え合わせするミニワーク（3-3のチェック形式、4-3〜5-4の選択形式）共通の項目データ。
export interface JudgeItem<TAnswer> {
  id: string;
  text: string;
  correctAnswer: TAnswer; // 3-3はboolean（必要か）、4-3以降は選択肢のid
  explanation: string; // 答え合わせ後に表示する解説
  explanationTag?: string; // 解説の頭に付けるラベル（4-3の「ひっかけ問題」など）
}

// 選択形式（4-3〜5-4）の選択肢1つ分。ボタンはこの配列の順に並ぶ（2択・3択どちらも可）
export interface JudgeChoice<TId extends string> {
  id: TId;
  label: string;
}
