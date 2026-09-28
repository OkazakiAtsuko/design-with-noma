import type { CharacterId } from '../scenario/types';

// 1-5「みんなに話を聞いてみよう」で聞く4人の要望データ。1-6・1-7でも
// 同じ4人・同じセリフを再利用する想定のため、ミニワーク横断の共通データとして
// ここに定義する（原本: docs/ミニワークの集約.md 1-5）。
// correctZoneId/zoneExplanationは1-7専用のフィールド（原本: 1-7の回答・解説）。
export type RequesterId = 'eigyo' | 'keiri' | 'genba' | 'shacho';

export type PriorityZoneId = 'must' | 'should' | 'could' | 'wont' | 'constraint';

export interface Requester {
  id: RequesterId;
  characterId: CharacterId; // src/assets/characters.ts の立ち絵と対応
  name: string; // 表示名（役職）
  request: string; // セリフ
  correctZoneId: PriorityZoneId; // 1-7の正解枠
  zoneExplanation: string; // 1-7の解説
}

export const REQUESTERS: Requester[] = [
  {
    id: 'eigyo',
    characterId: 'eigyo',
    name: '営業部長',
    request: '外出先からスマホでサクッと打刻したい。とにかくスピード重視で',
    correctZoneId: 'should',
    zoneExplanation:
      '速いほうが嬉しいのは確かですが、多少手間がかかっても打刻自体はできます。それに、経理部の「承認と写真添付」とはぶつかる部分があります。正しく記録できること（Must）を守った上で、できるだけ速くする、という位置づけなので「できれば」です。',
  },
  {
    id: 'keiri',
    characterId: 'keiri',
    name: '経理部',
    request: '不正防止のため、打刻には上長承認と写真添付を必須にしてほしい',
    correctZoneId: 'must',
    zoneExplanation:
      '勤怠データは給料の計算に使われる大事な記録です。不正な打刻を防げないと、記録そのものが信用できなくなり、システムを作る意味がなくなってしまいます。なので「絶対必要」です。',
  },
  {
    id: 'genba',
    characterId: 'genba',
    name: '現場作業員',
    request: '電波が悪い場所で使うから、オフライン入力できないと困る',
    correctZoneId: 'must',
    zoneExplanation:
      '電波がないと打刻できないなら、その人たちはそもそもシステムを使えません。「使いにくい」ではなく「使えない」になってしまうので、「絶対必要」です。',
  },
  {
    id: 'shacho',
    characterId: 'shacho',
    name: '社長',
    request: '来月末までにリリースしてくれ、開発費用もこれ以上は出せない',
    correctZoneId: 'constraint',
    zoneExplanation:
      'これは「こんな機能がほしい」という要望ではなく、「この期限と予算の中でやってね」という前提条件です。機能の一つとして並べるものではなく、むしろ「Must・Shouldのうち、どこまで実現できるか」を決める枠になります。',
  },
];
