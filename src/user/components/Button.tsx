import type { ButtonHTMLAttributes, Ref } from 'react';

type ButtonVariant = 'primary' | 'accent' | 'secondary';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = 'primary',
  className,
  ref,
  ...props
}: ButtonProps) {
  const classes = ['user-btn', `user-btn--${variant}`, className]
    .filter(Boolean)
    .join(' ');
  return <button ref={ref} className={classes} {...props} />;
}
