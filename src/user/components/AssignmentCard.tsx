import { Link } from 'react-router-dom';

interface AssignmentCardProps {
  title: string;
  locked: boolean;
}

// 章の全話読了までロック表示にする、メニュー画面用の課題入口カード。
// AssignmentPage内の課題一覧カード（.user-assignment-card）とは別物のため、
// クラス名を分けて衝突を避けている。
export function AssignmentCard({ title, locked }: AssignmentCardProps) {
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
            この章の話をすべて読み終えると挑戦できます。
          </p>
        </div>
      </div>
    );
  }

  return (
    <Link to="/assignment" className="user-assignment-teaser user-assignment-teaser--unlocked">
      <div>
        <div className="user-assignment-teaser__label">課題</div>
        <div className="user-assignment-teaser__title">{title}</div>
      </div>
    </Link>
  );
}
