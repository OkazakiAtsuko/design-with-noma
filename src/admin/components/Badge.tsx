import type { ReactNode } from 'react';

type BadgeVariant = 'done' | 'pending' | 'none';

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`admin-badge admin-badge--${variant}`}>{children}</span>;
}
