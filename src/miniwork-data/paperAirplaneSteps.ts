// 2-2「折り紙の指示をだそう！2回目！」で並べ替える紙飛行機の折り方の手順データ。
// 2-3（フローチャート化）でも同じ手順を使う想定のため、ミニワーク横断の共通データとして
// ここに定義する（原本: docs/ミニワークの集約.md 2-3の回答）。
// 配列の並び順がそのまま正しい順番。idに番号を含めないのは、DOM上から正解の順番が
// 推測できないようにするため。
export type PaperAirplaneStepId =
  | 'place-portrait'
  | 'fold-center-crease'
  | 'unfold'
  | 'fold-top-corners'
  | 'fold-edges-again'
  | 'fold-in-half'
  | 'fold-wing-1'
  | 'fold-wing-2'
  | 'spread-wings';

export interface PaperAirplaneStep {
  id: PaperAirplaneStepId;
  text: string; // 手順の文面
}

export const PAPER_AIRPLANE_STEPS: PaperAirplaneStep[] = [
  { id: 'place-portrait', text: '紙を縦長に置く' },
  { id: 'fold-center-crease', text: '左右の辺を合わせて縦半分に折り、真ん中に折り目をつける' },
  { id: 'unfold', text: '紙を開いて、元の縦長の状態に戻す' },
  { id: 'fold-top-corners', text: '上の左右の角を、それぞれ真ん中の折り目に合わせて三角に折る' },
  { id: 'fold-edges-again', text: '斜めになったふちを、もう一度真ん中の折り目に合わせて折る' },
  { id: 'fold-in-half', text: '折った部分が外側になるように、真ん中の折り目で半分に折る' },
  { id: 'fold-wing-1', text: '片方の翼を、斜めのふちが胴体の下のふちとそろうように折り下げる' },
  { id: 'fold-wing-2', text: '反対側の翼も、同じように折り下げる' },
  { id: 'spread-wings', text: '翼を広げて、左右が水平になるように整える' },
];
