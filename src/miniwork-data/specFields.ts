// 1-8「仕様書に落とし込もう」で使うオフライン打刻の仕様書データ（原本: docs/ミニワークの集約.md 1-8）。
// 3-1「機能を書き出そう」でも「期待する動作」の1文を再利用するため、ミニワーク横断の
// 共通データとしてここに定義する。
export type SpecFieldId = 'precondition' | 'trigger' | 'behavior' | 'exception' | 'acceptance';

export interface SpecField {
  id: SpecFieldId;
  label: string; // 表の左列固定ラベル
  content: string; // カードの文面（正解の内容）
  guide: string; // 答え合わせ後に表示する解説
}

export const SPEC_FIELDS: SpecField[] = [
  {
    id: 'precondition',
    label: '前提条件',
    content: '打刻アプリを起動しているが、通信不可の状態',
    guide: 'その機能が動くときの「状況」を書く',
  },
  {
    id: 'trigger',
    label: 'トリガー（きっかけ）',
    content: 'ユーザーが打刻ボタンを押す',
    guide: '機能が動き出す「きっかけ」となる操作や出来事を書く',
  },
  {
    id: 'behavior',
    label: '期待する動作',
    content:
      '打刻時刻と位置情報を端末内に一時保存し、「オフライン保存中」と表示。通信が回復したら自動でサーバーに送信',
    guide: 'システムが「何をするか」を書く',
  },
  {
    id: 'exception',
    label: '例外・エラーの動作',
    content:
      '同一日に複数回のオフライン打刻があった場合は全件記録し、最終判定は承認者が確認する。送信失敗が3回続いたら本人に通知する',
    guide: '「うまくいかないとき」にどうするかを書く',
  },
  {
    id: 'acceptance',
    label: '受け入れ条件',
    content: '機内モードで打刻→時刻がローカルに残る／通信回復後1分以内に自動送信される／送信履歴が管理画面から確認できる',
    guide: '「何を確認できたら完成」とするかを書く',
  },
];
