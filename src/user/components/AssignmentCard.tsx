import { Link } from 'react-router-dom';

interface AssignmentCardProps {
  itemKey: string;
  title: string;
  locked: boolean;
}

// 課題より前の話をすべて読み終えるまでロック表示にする、メニュー画面用の課題入口カード
// （4章・5章は課題のあとに続く話があるため、章の全話ではない）。
// 課題は章ごとに独立したページ（/assignment/:itemKey）になっているため、
// 自分の章のitemKeyへリンクする。
// AssignmentPage内の課題カード（.user-assignment-card）とは別物のため、
// クラス名を分けて衝突を避けている。
export function AssignmentCard({ itemKey, title, locked }: AssignmentCardProps) {
  if (locked) {
    return (
      <div className="user-assignment-teaser user-assignment-teaser--locked">
        <span className="user-assignment-teaser__icon" aria-hidden="true">
          🔒
        </span>
        <div>
          <div className="user-assignment-teaser__label">課題（ロック中）</div>
          <div className="user-assignment-teaser__title">{title}</div>
          <p className="user-assignment-teaser__hint">
            ここまでの話をすべて読み終えると挑戦できます。
          </p>
        </div>
      </div>
    );
  }

  return (
    <Link
      to={`/assignment/${itemKey}`}
      className="user-assignment-teaser user-assignment-teaser--unlocked"
    >
      <div>
        <div className="user-assignment-teaser__label">課題</div>
        <div className="user-assignment-teaser__title">{title}</div>
      </div>
    </Link>
  );
}
