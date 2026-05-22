import React from 'react';

export interface TfButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  block?: boolean;
  iconOnly?: boolean;
}

export const TfButton: React.FC<TfButtonProps> = ({
  variant = 'primary',
  size,
  loading = false,
  block = false,
  iconOnly = false,
  disabled,
  className,
  children,
  ...rest
}) => {
  const classes = [
    'tf-btn',
    `tf-btn--${variant}`,
    size === 'sm' ? 'tf-btn--sm' : '',
    size === 'lg' ? 'tf-btn--lg' : '',
    loading ? 'tf-btn--loading' : '',
    block ? 'tf-btn--block' : '',
    iconOnly ? 'tf-btn--icon' : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {children}
    </button>
  );
};
