import React from 'react';

// ── TfBadge ──────────────────────────────────────────────────

export interface TfBadgeProps {
  tone?: 'brand' | 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'dark' | 'solid-brand';
  dot?: boolean;
  children: React.ReactNode;
}

export const TfBadge: React.FC<TfBadgeProps> = ({ tone = 'neutral', dot = false, children }) => {
  const classes = ['tf-badge', `tf-badge--${tone}`].join(' ');

  return (
    <span className={classes}>
      {dot && <span className="dot" />}
      {children}
    </span>
  );
};

// ── TfChip ───────────────────────────────────────────────────

export interface TfChipProps {
  active?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  children: React.ReactNode;
}

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const TfChip: React.FC<TfChipProps> = ({ active = false, removable = false, onRemove, onClick, children }) => {
  const classes = ['tf-chip', active ? 'tf-chip--active' : ''].filter(Boolean).join(' ');

  return (
    <span className={classes} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {children}
      {removable && (
        <span
          className="close"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          role="button"
          aria-label="Remove"
        >
          <XIcon />
        </span>
      )}
    </span>
  );
};
