import { useEffect, useState } from 'react';
import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { shuffle } from '../../lib/shuffle';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/useAuth';
import { Button } from '../../user/components/Button';
import { useDragDropSensors } from '../../dragdrop/sensors';
import { DraggableChip } from '../../dragdrop/DraggableChip';
import { DropZone } from '../../dragdrop/DropZone';
import { ResultBadge } from '../../dragdrop/ResultBadge';
import { useZoneClassification } from '../../dragdrop/useZoneClassification';
import { DataTableHeading, DataTableRowContent } from './DataTable';
import { resolveAmbiguousCards } from './ambiguousCards';
import { resolveInterchangeableCards } from './interchangeableCards';
import './ZoneClassifyMiniWork.css';

export interface ClassifyZone {
  id: string;
  label: string; // 'grid'では画面に出さず、読み上げ用の名前として使う
  row?: number; // zoneLayout="grid"のときの行（0始まり）
  col?: number; // zoneLayout="grid"のときの列（0始まり）
}

export interface ClassifyCard {
  id: string;
  text: string; // カードの本文（'table'の枠では「内容」の列）
  title?: string; // 見出し（1-7の「営業部長」、3-4の項目名など）。ない場合は本文だけのカードになる
  iconSrc?: string; // 見出しの横に表示する画像（1-7のキャラクター）
  correctZoneId: string;
  explanation: string; // 答え合わせ後にカードの中に表示する解説
  // 入れ替えてもよいカードのグループ（3-4の2枚の「社員ID」など）。同じグループのカードは、
  // どのカードがどの枠に入っても、各枠に正しい枚数ずつ入っていれば正解とする
  interchangeableGroup?: string;
  // どちらとも言えるカード（5-1の「完成後、自分で動作確認する時間」）。zoneIdsのどの枠に置いても正解とし、
  // ○の代わりに△とlabelを表示する。correctZoneIdは、zoneIds以外の枠に置いたときの移動先になる。
  // interchangeableGroupとは同時に指定しない（入れ替えの割り当てはcorrectZoneIdだけを見るため）
  ambiguous?: { zoneIds: string[]; label: string };
}

interface ZoneClassifyMiniWorkProps {
  itemKey: string;
  onComplete: () => void;
  title: string;
  question: string;
  subject?: { label: string; text: string }; // 画面上部に枠で囲んで表示する題材
  hint?: string; // 判断のヒント
  zones: ClassifyZone[];
  cards: ClassifyCard[];
  cardLabel: string; // カード置き場の見出し
  shuffleCards?: boolean; // trueの場合、カード置き場をランダムな順番にする（省略時はcardsの順）
  // 'column'（省略時）: 枠の中にカードを縦に並べる（1-7・3-2）
  // 'table': 枠の中を「項目｜内容」の表の見た目にし、カードを表の1行として表示する（3-4）
  // 'grid': 行見出し×列見出しの表のマスを枠にする（1-8・3-7）。gridと、各枠のrow・colを指定する
  zoneLayout?: 'column' | 'table' | 'grid';
  grid?: {
    rowLabels: string[];
    columnLabels: string[]; // 空の場合は列見出しの行を出さない（1-8）
    cornerLabel?: string; // 左上の見出し
  };
  // trueの場合、1つの枠に入るカードは1枚だけにし、入っている枠に置いたら入れ替える（1-8・3-7）
  singleItemPerZone?: boolean;
  // カード置き場を枠の上（'top'、省略時）か、横（'side'、3-7）に置く
  poolPlacement?: 'top' | 'side';
  // 答え合わせ後に、2つの枠を指定グループのカードでつなぐ表示をする（3-4の「社員IDでつながる」）。
  // 枠が2つのときだけ指定できる。各枠でそのグループのカードを一番上の行に並べ、その高さに線を引く
  link?: { group: string; label: string };
  // 'compact': カードを文字の長さに合わせた幅にし、余白を詰める（カードが多い3-5用）。省略時は'normal'
  cardSize?: 'normal' | 'compact';
  explanation?: string; // 答え合わせ後に、枠の下に1つだけ表示する全体の解説
}

// 「カードを決まった枠にドラッグ&ドロップで仕分けて答え合わせ」形式のミニワーク共通の画面（1-7・1-8・3-2〜3-5・3-7・5-1）。
// 1つの枠に複数のカードを入れられる（singleItemPerZoneで1枠1枚にもできる）。答え合わせでは○×を表示し、不正解のカードは正しい枠へ移動して、
// すべてのカードに解説を表示する。各ミニワークは枠・カード・文言を渡すだけにする。
export function ZoneClassifyMiniWork({
  itemKey,
  onComplete,
  title,
  question,
  subject,
  hint,
  zones,
  cards,
  cardLabel,
  shuffleCards = false,
  zoneLayout = 'column',
  link,
  cardSize = 'normal',
  explanation,
  grid,
  singleItemPerZone = false,
  poolPlacement = 'top',
}: ZoneClassifyMiniWorkProps) {
  const { session } = useAuth();
  const sensors = useDragDropSensors();

  const [lessonItemId, setLessonItemId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const cardIds = cards.map((card) => card.id);
  const { assignments, checked, results, allPlaced, assign, checkAnswers } = useZoneClassification(cardIds, {
    singleItemPerZone,
  });

  const [orderedCardIds] = useState(() => (shuffleCards ? shuffle(cardIds) : cardIds));
  // 答え合わせで決まった「各カードがどのカードの正解（枠と解説）を受け持つか」（入れ替えてもよいカード用）
  const [resolvedSources, setResolvedSources] = useState<Record<string, ClassifyCard> | null>(null);
  // 答え合わせで△（どちらとも言える）になったカードのid
  const [ambiguousIds, setAmbiguousIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('lesson_items')
        .select('id')
        .eq('item_key', itemKey)
        .single();

      if (error || !data) {
        setLoadError('ミニワークの読み込みに失敗しました。');
        return;
      }
      setLessonItemId(data.id);
    }

    void load();
  }, [itemKey]);

  function handleDragEnd(event: DragEndEvent) {
    if (!event.over) return;
    const targetId = String(event.over.id);
    assign(String(event.active.id), targetId === 'pool' ? null : targetId);
  }

  function handleCheckAnswers() {
    // ①入れ替えてもよいカードの受け持ちを決め、②どちらとも言えるカードの正解の枠を決めてから判定する
    const resolved = resolveInterchangeableCards(cards, assignments);
    const { correctZoneByCardId, ambiguousIds: nextAmbiguousIds } = resolveAmbiguousCards(cards, resolved, assignments);
    setResolvedSources(resolved);
    setAmbiguousIds(nextAmbiguousIds);
    checkAnswers(correctZoneByCardId);
  }

  async function handleFinish() {
    if (!session || !lessonItemId) return;
    setSaving(true);

    await supabase.from('progress').upsert(
      {
        user_id: session.user.id,
        lesson_item_id: lessonItemId,
        status: 'completed',
        completed_at: new Date().toISOString(),
        answer_data: null, // 振り分けた枠・正誤結果は保存しない（完了したことのみ記録する）
      },
      { onConflict: 'user_id,lesson_item_id' },
    );

    setSaving(false);
    onComplete();
  }

  if (loadError) {
    return (
      <div>
        <h1>ミニワーク</h1>
        <p role="alert">{loadError}</p>
      </div>
    );
  }

  const cardById = new Map(cards.map((card) => [card.id, card]));

  function renderExplanation(card: ClassifyCard) {
    if (!checked) return null;
    // 入れ替えてもよいカードは、受け持った正解（入った枠）の解説を表示する
    const source = resolvedSources?.[card.id] ?? card;
    return <p className="zone-classify-mini-work__card-explanation">{source.explanation}</p>;
  }

  // 答え合わせ後の○×（どちらとも言えるカードは△と「どちらとも言える」などのラベル）
  function renderResult(card: ClassifyCard) {
    if (!checked || !results) return null;
    if (!ambiguousIds.has(card.id)) return <ResultBadge correct={results[card.id]} />;
    return (
      <span className="zone-classify-mini-work__ambiguous">
        <ResultBadge correct ambiguous />
        {card.ambiguous?.label}
      </span>
    );
  }

  function renderCard(card: ClassifyCard) {
    const badge = renderResult(card);
    return (
      <DraggableChip key={card.id} id={card.id} disabled={checked} className="zone-classify-mini-work__card">
        {card.title !== undefined ? (
          <>
            <div className="zone-classify-mini-work__card-header">
              {card.iconSrc && <img src={card.iconSrc} alt={card.title} />}
              <span className="zone-classify-mini-work__card-title">{card.title}</span>
              {badge}
            </div>
            <p className="zone-classify-mini-work__card-text">{card.text}</p>
          </>
        ) : (
          <div className="zone-classify-mini-work__card-header">
            <p className="zone-classify-mini-work__card-text zone-classify-mini-work__card-text--main">{card.text}</p>
            {badge}
          </div>
        )}
        {renderExplanation(card)}
      </DraggableChip>
    );
  }

  // 'table'の枠の中での1行（左に項目名、右に内容、右端に○×、解説は行の下）
  function renderTableRow(card: ClassifyCard) {
    const linked = checked && link !== undefined && card.interchangeableGroup === link.group;
    return (
      <DraggableChip
        key={card.id}
        id={card.id}
        disabled={checked}
        className={['data-table__row', linked && 'data-table__row--highlighted'].filter(Boolean).join(' ')}
      >
        <DataTableRowContent
          title={card.title}
          text={card.text}
          trailing={renderResult(card)}
        />
        {renderExplanation(card)}
      </DraggableChip>
    );
  }

  function zoneCards(zoneId: string) {
    const inZone = cards.filter((card) => assignments[card.id] === zoneId);
    if (!checked || !link) return inZone;
    // 答え合わせ後は、つなぐグループのカードを一番上の行に並べ、2つの枠で高さをそろえる
    const isLinked = (card: ClassifyCard) => card.interchangeableGroup === link.group;
    return [...inZone.filter(isLinked), ...inZone.filter((card) => !isLinked(card))];
  }

  function renderZone(zone: ClassifyZone) {
    return (
      <DropZone
        key={zone.id}
        id={zone.id}
        className={`zone-classify-mini-work__zone zone-classify-mini-work__zone--${zoneLayout}`}
      >
        {zoneLayout === 'table' ? (
          <>
            <DataTableHeading label={zone.label} />
            <div className="data-table__rows">{zoneCards(zone.id).map((card) => renderTableRow(card))}</div>
          </>
        ) : (
          <>
            <div className="zone-classify-mini-work__zone-label">{zone.label}</div>
            <div className="zone-classify-mini-work__zone-cards">
              {zoneCards(zone.id).map((card) => renderCard(card))}
            </div>
          </>
        )}
      </DropZone>
    );
  }

  // 'grid'：行見出し×列見出しの表の各マスを枠にする
  function renderGrid() {
    if (!grid) return null;
    const columnCount = Math.max(grid.columnLabels.length, ...zones.map((zone) => (zone.col ?? 0) + 1));
    return (
      <table className="zone-classify-mini-work__grid">
        {grid.columnLabels.length > 0 && (
          <thead>
            <tr>
              <th className="zone-classify-mini-work__grid-corner">{grid.cornerLabel}</th>
              {grid.columnLabels.map((label) => (
                <th key={label} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {grid.rowLabels.map((rowLabel, row) => (
            <tr key={rowLabel}>
              <th scope="row">{rowLabel}</th>
              {Array.from({ length: columnCount }, (_, col) => {
                const zone = zones.find((z) => z.row === row && z.col === col);
                return (
                  <td key={col}>
                    {zone && (
                      <DropZone id={zone.id} className="zone-classify-mini-work__cell">
                        <span className="zone-classify-mini-work__visually-hidden">{zone.label}</span>
                        {zoneCards(zone.id).map((card) => renderCard(card))}
                      </DropZone>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  function renderZones() {
    if (zoneLayout === 'grid') return renderGrid();
    if (link !== undefined && zones.length === 2) {
      return (
        // 2つの枠の間に、答え合わせ後につなぎの線を表示する列を最初から空けておく（レイアウトが動かないように）
        <div className="zone-classify-mini-work__zones zone-classify-mini-work__zones--linked">
          {renderZone(zones[0])}
          <div className="zone-classify-mini-work__link" aria-hidden={!checked}>
            {checked && (
              <div className="zone-classify-mini-work__link-line">
                <span className="zone-classify-mini-work__link-label">{link.label}</span>
              </div>
            )}
          </div>
          {renderZone(zones[1])}
        </div>
      );
    }
    return (
      <div className="zone-classify-mini-work__zones" style={{ gridTemplateColumns: `repeat(${zones.length}, 1fr)` }}>
        {zones.map((zone) => renderZone(zone))}
      </div>
    );
  }

  const poolCardIds = orderedCardIds.filter((id) => assignments[id] === null);
  const pool = (
    <div className="zone-classify-mini-work__pool">
      <p className="zone-classify-mini-work__pool-label">{cardLabel}</p>
      <DropZone id="pool" className="zone-classify-mini-work__pool-zone">
        {poolCardIds.map((id) => renderCard(cardById.get(id)!))}
        {poolCardIds.length === 0 && <p className="zone-classify-mini-work__pool-empty">すべて振り分けました</p>}
      </DropZone>
    </div>
  );

  return (
    <div
      className={`zone-classify-mini-work zone-classify-mini-work--${cardSize} zone-classify-mini-work--pool-${poolPlacement}`}
    >
      <h1>{title}</h1>
      <p className="user-mini-work__question">{question}</p>

      {subject && (
        <figure className="user-mini-work__subject">
          <figcaption className="user-mini-work__subject-label">{subject.label}</figcaption>
          <p className="user-mini-work__subject-text">{subject.text}</p>
        </figure>
      )}
      {hint && <p className="zone-classify-mini-work__hint">ヒント：{hint}</p>}

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        {poolPlacement === 'side' ? (
          <div className="zone-classify-mini-work__side-layout">
            {renderZones()}
            {pool}
          </div>
        ) : (
          <>
            {pool}
            {renderZones()}
          </>
        )}
      </DndContext>

      {checked && explanation && <p className="zone-classify-mini-work__explanation">{explanation}</p>}

      {!checked ? (
        <div className="user-actions">
          <Button onClick={handleCheckAnswers} disabled={!allPlaced}>
            答え合わせ
          </Button>
        </div>
      ) : (
        <div className="user-actions">
          <Button onClick={() => void handleFinish()} disabled={saving}>
            {saving ? '記録中...' : '完了'}
          </Button>
        </div>
      )}
    </div>
  );
}
