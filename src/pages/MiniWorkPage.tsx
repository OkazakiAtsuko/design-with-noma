import type { ReactElement } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AddLocationFieldMiniWork } from './miniwork/AddLocationFieldMiniWork';
import { AttendanceCheckFlowchartMiniWork } from './miniwork/AttendanceCheckFlowchartMiniWork';
import { AttendanceFlowchartMiniWork } from './miniwork/AttendanceFlowchartMiniWork';
import { AttendanceLoopFlowchartMiniWork } from './miniwork/AttendanceLoopFlowchartMiniWork';
import { AttendanceTableClassifyMiniWork } from './miniwork/AttendanceTableClassifyMiniWork';
import { BatchOrRealtimeMiniWork } from './miniwork/BatchOrRealtimeMiniWork';
import { BoundaryValueJudgeMiniWork } from './miniwork/BoundaryValueJudgeMiniWork';
import { ChoiceMiniWork } from './miniwork/ChoiceMiniWork';
import { CorrectionRequestJudgeMiniWork } from './miniwork/CorrectionRequestJudgeMiniWork';
import { DesignTriadClassifyMiniWork } from './miniwork/DesignTriadClassifyMiniWork';
import { EstimateOverlookClassifyMiniWork } from './miniwork/EstimateOverlookClassifyMiniWork';
import { FeatureSplitMiniWork } from './miniwork/FeatureSplitMiniWork';
import { ForgotAttendanceFlowchartMiniWork } from './miniwork/ForgotAttendanceFlowchartMiniWork';
import { GranularityClassifyMiniWork } from './miniwork/GranularityClassifyMiniWork';
import { HearRequestsMiniWork } from './miniwork/HearRequestsMiniWork';
import { InputMethodTradeoffMiniWork } from './miniwork/InputMethodTradeoffMiniWork';
import { InvalidValueJudgeMiniWork } from './miniwork/InvalidValueJudgeMiniWork';
import { LateCheckReflectionMiniWork } from './miniwork/LateCheckReflectionMiniWork';
import { OrigamiFlowchartMiniWork } from './miniwork/OrigamiFlowchartMiniWork';
import { OrigamiInstructionMiniWork } from './miniwork/OrigamiInstructionMiniWork';
import { OrigamiOrderMiniWork } from './miniwork/OrigamiOrderMiniWork';
import { OvertimeAlertReflectionMiniWork } from './miniwork/OvertimeAlertReflectionMiniWork';
import { PartChoiceMiniWork } from './miniwork/PartChoiceMiniWork';
import { ProgressSignJudgeMiniWork } from './miniwork/ProgressSignJudgeMiniWork';
import { RecordFieldChecklistMiniWork } from './miniwork/RecordFieldChecklistMiniWork';
import { ReportDecisionJudgeMiniWork } from './miniwork/ReportDecisionJudgeMiniWork';
import { RequestClassifyMiniWork } from './miniwork/RequestClassifyMiniWork';
import { SpecDraftMiniWork } from './miniwork/SpecDraftMiniWork';
import { SpecMatchMiniWork } from './miniwork/SpecMatchMiniWork';
import { StickerMiniWork } from './miniwork/StickerMiniWork';
import { TaskGranularityJudgeMiniWork } from './miniwork/TaskGranularityJudgeMiniWork';
import { UmbrellaFlowchartMiniWork } from './miniwork/UmbrellaFlowchartMiniWork';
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
  '1-8': (props) => <SpecMatchMiniWork {...props} />,
  '2-1': (props) => <OrigamiInstructionMiniWork {...props} />,
  '2-2': (props) => <OrigamiOrderMiniWork {...props} />,
  '2-3': (props) => <OrigamiFlowchartMiniWork {...props} />,
  '2-4': (props) => <UmbrellaFlowchartMiniWork {...props} />,
  '2-5': (props) => <AttendanceFlowchartMiniWork {...props} />,
  '2-6': (props) => <ForgotAttendanceFlowchartMiniWork {...props} />,
  '2-7': (props) => <AttendanceCheckFlowchartMiniWork {...props} />,
  '2-8': (props) => <AttendanceLoopFlowchartMiniWork {...props} />,
  '3-1': (props) => <FeatureSplitMiniWork {...props} />,
  '3-2': (props) => <GranularityClassifyMiniWork {...props} />,
  '3-3': (props) => <RecordFieldChecklistMiniWork {...props} />,
  '3-4': (props) => <AttendanceTableClassifyMiniWork {...props} />,
  '3-5': (props) => <DesignTriadClassifyMiniWork {...props} />,
  '3-6': (props) => <AddLocationFieldMiniWork {...props} />,
  '3-7': (props) => <InputMethodTradeoffMiniWork {...props} />,
  '3-8': (props) => <BatchOrRealtimeMiniWork {...props} />,
  '4-1': (props) => <LateCheckReflectionMiniWork {...props} />,
  '4-2': (props) => <OvertimeAlertReflectionMiniWork {...props} />,
  '4-3': (props) => <CorrectionRequestJudgeMiniWork {...props} />,
  '4-4': (props) => <BoundaryValueJudgeMiniWork {...props} />,
  '4-5': (props) => <InvalidValueJudgeMiniWork {...props} />,
  '5-1': (props) => <EstimateOverlookClassifyMiniWork {...props} />,
  '5-2': (props) => <TaskGranularityJudgeMiniWork {...props} />,
  '5-3': (props) => <ProgressSignJudgeMiniWork {...props} />,
  '5-4': (props) => <ReportDecisionJudgeMiniWork {...props} />,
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
