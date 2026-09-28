import type { ReactElement } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChoiceMiniWork } from './miniwork/ChoiceMiniWork';
import { HearRequestsMiniWork } from './miniwork/HearRequestsMiniWork';
import { PartChoiceMiniWork } from './miniwork/PartChoiceMiniWork';
import { RequestClassifyMiniWork } from './miniwork/RequestClassifyMiniWork';
import { SpecDraftMiniWork } from './miniwork/SpecDraftMiniWork';
import { StickerMiniWork } from './miniwork/StickerMiniWork';
import { WordClickMiniWork } from './miniwork/WordClickMiniWork';

// どのミニワークを表示するかは `/mini-work?item=<item_key>` のクエリパラメータで指定する
// （GamePageの `?ep=` と同じ考え方）。どのミニワークをいつ出題するかの進行制御自体は
// 別タスクで実装するため、ここでは item_key → コンポーネントの対応のみを持つ。
// パラメータ未指定時は既存の挙動を維持するため '1-3' をデフォルトにする。
const DEFAULT_ITEM_KEY = '1-3';

interface MiniWorkComponentProps {
  itemKey: string;
  onComplete: () => void;
}

const MINI_WORK_REGISTRY: Record<string, (props: MiniWorkComponentProps) => ReactElement> = {
  '1-1': (props) => <StickerMiniWork {...props} />,
  '1-2': (props) => <WordClickMiniWork {...props} />,
  '1-3': (props) => <ChoiceMiniWork {...props} />,
  '1-4': (props) => <PartChoiceMiniWork {...props} />,
  '1-5': (props) => <HearRequestsMiniWork {...props} />,
  '1-6': (props) => <SpecDraftMiniWork {...props} />,
  '1-7': (props) => <RequestClassifyMiniWork {...props} />,
};

export function MiniWorkPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedItemKey = searchParams.get('item');
  const itemKey = requestedItemKey && MINI_WORK_REGISTRY[requestedItemKey] ? requestedItemKey : DEFAULT_ITEM_KEY;

  // ゲーム画面（GamePage）からミニワークへ遷移した場合、`returnItem`に元のシナリオの
  // item_key（例: '1.1'）が入る。完了後はそのシナリオへ戻り、保存済みの続きから再開する。
  // 未指定（直接/mini-workへアクセスした場合など）は従来通り/gameへ戻る。
  const returnItem = searchParams.get('returnItem');

  function handleComplete() {
    if (returnItem) {
      navigate(`/game?ep=${encodeURIComponent(returnItem)}`);
    } else {
      navigate('/game');
    }
  }

  const renderMiniWork = MINI_WORK_REGISTRY[itemKey];
  return renderMiniWork({ itemKey, onComplete: handleComplete });
}
