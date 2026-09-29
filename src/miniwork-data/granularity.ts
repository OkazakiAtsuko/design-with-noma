// 機能・タスクの「粒度」を判断する3つの分類。3-2「機能の粒度を判断しよう」と、
// 5-2（タスクの粒度）で共有するため、ミニワーク横断の共通データとしてここに定義する。
export type GranularityZoneId = 'too-coarse' | 'just-right' | 'too-fine';

export const GRANULARITY_ZONES: { id: GranularityZoneId; label: string }[] = [
  { id: 'too-coarse', label: '粗すぎる' },
  { id: 'just-right', label: 'ちょうどいい' },
  { id: 'too-fine', label: '細かすぎる' },
];
