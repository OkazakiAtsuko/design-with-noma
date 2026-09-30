import './TestKindSummary.css';

// 4章で学んだテストの種類（正常系・境界値・異常系）をカードで横に並べたまとめ図（4-5の答え合わせ後）。
// カードの上に「有効な値・想定内」「無効な値・想定外」の帯をかけ、境界値はあくまで有効な値で、
// 異常系とは違うことを形で示す（4-4のBoundaryNumberLineと同じ「帯で範囲を示す」見せ方）。

export type TestKindScope = 'valid' | 'invalid';

export interface TestKind {
  name: string; // '境界値'
  description: string; // '基準のギリギリの値'
  examples: string; // '8:59・9:00・9:01'
  scope: TestKindScope; // 上の帯のどちらに入るか
}

interface TestKindSummaryProps {
  title: string;
  scopes: Record<TestKindScope, string>; // 帯のラベル
  kinds: TestKind[]; // 左から順に並べる
  caption: string; // 図の下の説明
}

export function TestKindSummary({ title, scopes, kinds, caption }: TestKindSummaryProps) {
  // 同じ帯が続くカードをまとめて、帯1本分の幅（列数）にする
  const bands: { scope: TestKindScope; span: number }[] = [];
  for (const kind of kinds) {
    const last = bands[bands.length - 1];
    if (last && last.scope === kind.scope) {
      last.span += 1;
    } else {
      bands.push({ scope: kind.scope, span: 1 });
    }
  }

  const columns = { gridTemplateColumns: `repeat(${kinds.length}, 1fr)` };

  return (
    <figure className="test-kind-summary">
      <figcaption className="test-kind-summary__title">{title}</figcaption>

      <div className="test-kind-summary__grid" style={columns}>
        {bands.map((band, index) => (
          <div
            key={index}
            className={`test-kind-summary__band test-kind-summary__band--${band.scope}`}
            style={{ gridColumn: `span ${band.span}` }}
          >
            {scopes[band.scope]}
          </div>
        ))}

        {kinds.map((kind) => (
          <section key={kind.name} className="test-kind-summary__card">
            <h3 className={`test-kind-summary__name test-kind-summary__name--${kind.scope}`}>{kind.name}</h3>
            <p className="test-kind-summary__description">{kind.description}</p>
            <p className="test-kind-summary__examples">例：{kind.examples}</p>
          </section>
        ))}
      </div>

      <p className="test-kind-summary__caption">{caption}</p>
    </figure>
  );
}
