import { useEffect, useState } from 'react';
import type { FlowWalkStep } from './walk';

const INITIAL_DELAY_MS = 600;
const MIN_DELAY_MS = 150;
const SPEED_UP_RATE = 0.9; // 1ステップ進むごとに待ち時間を何倍にするか

// 最初はゆっくり見せ、同じ流れの繰り返しだと分かったころから徐々に速くする
function delayFor(stepIndex: number): number {
  return Math.max(MIN_DELAY_MS, INITIAL_DELAY_MS * SPEED_UP_RATE ** stepIndex);
}

// buildFlowWalkで求めた順番（steps）を、時間に合わせて1ステップずつ再生する。
// current: 今いるステップ（再生前はnull）／playing: 再生中か／playedOnce: 一度でも最後まで再生したか
export function useFlowAnimation(steps: FlowWalkStep[]) {
  const [index, setIndex] = useState<number | null>(null);
  const [playedOnce, setPlayedOnce] = useState(false);

  const lastIndex = steps.length - 1;

  useEffect(() => {
    if (index === null || index >= lastIndex) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 1 === lastIndex) setPlayedOnce(true);
    }, delayFor(index));
    // 画面を離れたとき・再生し直したときにタイマーを止める
    return () => clearTimeout(timer);
  }, [index, lastIndex]);

  // 最初から再生する（再生中に呼んだ場合も最初からやり直す）
  function play() {
    if (steps.length === 0) return;
    setIndex(0);
  }

  return {
    current: index === null ? null : steps[index],
    playing: index !== null && index < lastIndex,
    playedOnce,
    play,
  };
}
