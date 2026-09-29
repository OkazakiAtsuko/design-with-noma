// 項目ごとに判断して答え合わせするミニワーク（3-3のチェック形式、4-3〜5-4の選択形式）共通の項目データ。
export interface JudgeItem<TAnswer> {
  id: string;
  text: string;
  correctAnswer: TAnswer; // 3-3はboolean（必要か）、4-3以降は選択肢のid
  explanation: string; // 答え合わせ後に表示する解説
}
