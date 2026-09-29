import type { Episode } from '../types';

// docs/1.要件定義思考.md「仕様書への落とし込み」全文（197〜263行付近）。
// 続く「TOPIC：なんで要件定義って必要？」コラムは独立した話（1-5）として分離した。
// ★ワークの設問・選択肢自体はミニワーク側のデータ（docs/ミニワークの集約.md）のため含めない。
// 「上司」はキャラクター素材が未用意のため、地の文（speaker: null）でセリフを表現する。
export const episode1_4: Episode = {
  id: '1-4',
  phase: 1,
  title: '仕様書は技術者を動かす重要ドキュメントだ！',
  lines: [
    {
      speaker: null,
      background: 'office_asa',
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ],
      text: 'すべての仕様を分けた野間は意気揚々と仕様書を書きあげました。',
    },
    {
      speaker: 'noma',
      text: '電波が悪いところでもオフラインで打刻できるようにする……\n承認と写真添付を必須にする……うん！\nMustは入れこんだし、これでキミも立派な仕様書だぜ！',
    },
    { speaker: 'doi', text: '野間、上司へ仕様書を見せるんだろう？\n一緒に行こうか？' },
    { speaker: 'noma', text: 'いいんですか！\nお願いします！' },
    { speaker: null,
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'joshi', position: 'center' },
        { id: 'doi', position: 'right' },
      ], 
      text: '―― 上司の机周辺' },
    { speaker: 'noma', text: '……という仕様書を書きあげました！\nお願いします！' },
    { speaker: 'joshi', text: 'ふむ……' },
    {
      speaker: 'joshi',
      text: '聞きたいんだけど、オフラインで打刻したデータは電波が戻ったらどう送信されるの？\n手動かな？自動かな？',
    },
    { speaker: 'noma', text: 'え？' },
    { speaker: 'joshi', text: 'あと、同じ日に2回打刻されてた場合はどっちが正になるの？' },
    { speaker: 'noma', text: 'うーん？' },
    {
      speaker: 'joshi',
      text: '写真添付自体が必須っていうけど、写真が添付できない場合は打刻自体をブロックする感じ？',
    },
    { speaker: 'noma', text: '……先輩……。' },
    { speaker: 'doi', text: '野間、これも前にやった『曖昧な言葉を疑う』ができていない結果だな。' },
    { speaker: 'noma', text: 'えー、どれが曖昧な言葉なんですか？' },
    { speaker: 'doi', text: '例えば『オフラインで打刻ができるようにする』は曖昧な言葉だね。' },
    { speaker: 'noma', text: 'え、でもMustに絞って5W1Hで質問を決めたのに？' },
    {
      speaker: 'doi',
      text: '決めたのは"何をやるか"までだろう？\n仕様書に必要なのは、"どういう時に・何が起きて・何が起きないか"まで書き切ること。\n曖昧さを疑う目は、要件を集める時だけじゃなく、書く時にも使うんだ。',
    },
    { speaker: 'doi', text: 'ほら、そんな顔してないで、一緒にやり直そう。' },
    { speaker: null,
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'doi', position: 'right' },
      ], 
      text: '―― 野間と土井のオフィス' },
    { speaker: 'doi', text: 'まず、仕様書に必要な内容を伝えよう。\n以下は仕様書に必要な内容になるから覚えておくといい。' },
    {
      speaker: 'doi',
      text: '・前提条件：どんな状況で発生する機能か\n・トリガー（きっかけ）：何をしたら動くか',
    },
        {
      speaker: 'doi',
      text: '・期待する動作：正常時、なにが起きるのか\n・例外・エラーの動作：うまくいかないとき、何が起こるのか\n・受け入れ条件：「これができていればOK」と誰もが判断できる基準',
    },
    { speaker: 'doi', text: 'できるようにする、だけじゃ開発担当者は動けない。\n5W1Hで集めた情報をこの型に流し込むのが仕様書を仕上げるということだな。' },
    { speaker: 'noma', text: 'よし、やってみます！' , miniWork: '1-8'},
    { speaker: 'noma', text: 'できました！' },
    { speaker: 'doi', text: 'よし、その調子で他の機能も落とし込んでみるといい。' },
    { speaker: null,
      characters: [
        { id: 'noma', position: 'left' },
        { id: 'joshi', position: 'center' },
        { id: 'doi', position: 'right' },
      ], 
      text: '―― 数日後' },
    { speaker: 'joshi', text: '……うん、これなら大丈夫そうかな' },
    { speaker: 'noma', text: 'やりました！俺、ラッキーで、パリピで、イケイケです！' },
    { speaker: 'joshi', text: 'ら、ぱ？' },
    { speaker: 'doi', text: 'すみません、こいつの病気です。' },
    { speaker: null, text: 'Noma memo:\n・仕様書は技術者を動かす重要な書類らしい！\n・仕様書は機能を前提条件、トリガー、期待する動作、例外・エラーの動作、受け入れ条件に分解する必要がある\n・曖昧な言葉、意外に多い！' },
  ],
};
