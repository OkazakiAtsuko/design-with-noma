import { GRANULARITY_ZONES, type GranularityZoneId } from '../../miniwork-data/granularity';
import { ZoneClassifyMiniWork, type ClassifyCard } from './ZoneClassifyMiniWork';

// ミニワーク3-2「機能の粒度を判断しよう」
// 「写真添付を必須にする」を分解したパーツ案8つを、粒度ごとに仕分ける（原本: docs/ミニワークの集約.md 3-2）
const CARDS: (ClassifyCard & { correctZoneId: GranularityZoneId })[] = [
  {
    id: 'make-photo-feature',
    text: '写真添付機能を作る',
    correctZoneId: 'too-coarse',
    explanation: '機能の名前を言っているだけで、中で何をするのかが分からない',
  },
  {
    id: 'attach-photo-to-clock-in',
    text: '打刻機能に写真をつける',
    correctZoneId: 'too-coarse',
    explanation: '言い方を変えただけで、「選ぶ」「送る」「確認する」などの具体的な動きが見えない',
  },
  {
    id: 'select-photo',
    text: '写真を選択(またはカメラで撮影)する',
    correctZoneId: 'just-right',
    explanation: '利用者の1つの操作として、まとまっている',
  },
  {
    id: 'upload-photo',
    text: '選択した写真をアップロードする',
    correctZoneId: 'just-right',
    explanation: 'システムが行う1つの処理として、まとまっている',
  },
  {
    id: 'check-photo-attached',
    text: '写真が添付されているかチェックする',
    correctZoneId: 'just-right',
    explanation: '「写真は必須」というルールを守るための1つの処理として、まとまっている',
  },
  {
    id: 'start-camera-lens',
    text: 'カメラのレンズを起動する',
    correctZoneId: 'too-fine',
    explanation: 'スマホが自動でやってくれる部分で、自分たちで設計する単位ではない',
  },
  {
    id: 'find-shutter-button',
    text: 'シャッターボタンの位置を指で確認する',
    correctZoneId: 'too-fine',
    explanation: '人の動作そのもので、システムの機能ではない',
  },
  {
    id: 'wait-memory-write',
    text: '画像データがメモリに書き込まれるのを待つ',
    correctZoneId: 'too-fine',
    explanation: '機械の内部の動きで、設計の段階で気にする単位ではない',
  },
];

interface GranularityClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
}

export function GranularityClassifyMiniWork({ itemKey, onComplete }: GranularityClassifyMiniWorkProps) {
  return (
    <ZoneClassifyMiniWork
      itemKey={itemKey}
      onComplete={onComplete}
      title="機能の粒度を判断しよう"
      question="パーツ案のカードを、「粗すぎる」「ちょうどいい」「細かすぎる」の枠にドラッグして仕分けてみよう"
      subject={{ label: '分解する機能', text: '写真添付を必須にする' }}
      hint="それ1つで、作る・確認する単位としてまとまっているかな？"
      zones={GRANULARITY_ZONES}
      cards={CARDS}
      cardLabel="パーツ案カード"
      shuffleCards
    />
  );
}
