import './BoundaryNumberLine.css';

// 境界値の「3点セット」（一歩手前・基準ちょうど・一歩あと）を数直線風に見せる図（4-4の答え合わせ後）。
// 点は等間隔に並べ、その上の帯を点ごとの判定（below/above）で色分けする。
// 基準ちょうどの点がどちらの帯に入るかで、「以下／より後」のような境目の扱いが形で分かる。

export type BoundaryZone = 'below' | 'above';

export interface BoundaryPoint {
  value: string; // '9:00'
  role: string; // '基準ちょうど'
  zone: BoundaryZone; // どちらの帯に入るか
  isBase?: boolean; // 基準の点として強調する
}

interface BoundaryNumberLineProps {
  title: string;
  zones: Record<BoundaryZone, string>; // 帯のラベル（'遅刻ではない' / '遅刻'）
  points: BoundaryPoint[]; // 左から順に並べる
  caption: string; // 図の下の説明
}

export function BoundaryNumberLine({ title, zones, points, caption }: BoundaryNumberLineProps) {
  // 同じ帯が続く点をまとめて、帯1本分の幅（列数）にする
  const bands: { zone: BoundaryZone; span: number }[] = [];
  for (const point of points) {
    const last = bands[bands.length - 1];
    if (last && last.zone === point.zone) {
      last.span += 1;
    } else {
      bands.push({ zone: point.zone, span: 1 });
    }
  }

  const columns = { gridTemplateColumns: `repeat(${points.length}, 1fr)` };

  return (
    <figure className="boundary-number-line">
      <figcaption className="boundary-number-line__title">{title}</figcaption>

      <div className="boundary-number-line__bands" style={columns}>
        {bands.map((band, index) => (
          <div
            key={index}
            className={`boundary-number-line__band boundary-number-line__band--${band.zone}`}
            style={{ gridColumn: `span ${band.span}` }}
          >
            {zones[band.zone]}
          </div>
        ))}
      </div>

      <ol className="boundary-number-line__points" style={columns}>
        {points.map((point) => (
          <li
            key={point.value}
            className={[
              'boundary-number-line__point',
              point.isBase && 'boundary-number-line__point--base',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span
              className={`boundary-number-line__dot boundary-number-line__dot--${point.zone}`}
              aria-hidden="true"
            />
            <span className="boundary-number-line__value">{point.value}</span>
            <span className="boundary-number-line__role">{point.role}</span>
            <span className={`boundary-number-line__judge boundary-number-line__judge--${point.zone}`}>
              {zones[point.zone]}
            </span>
          </li>
        ))}
      </ol>

      <p className="boundary-number-line__caption">{caption}</p>
    </figure>
  );
}
