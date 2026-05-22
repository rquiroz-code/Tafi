import React from 'react';

// ── TfList ───────────────────────────────────────────────────

const ListDivider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="tf-list__divider">{children}</div>
);

type TfListComponent = React.FC<{ children?: React.ReactNode }> & {
  Divider: typeof ListDivider;
};

export const TfList: TfListComponent = ({ children }) => (
  <div className="tf-list">{children}</div>
);

TfList.Divider = ListDivider;

// ── TfTableItem ──────────────────────────────────────────────

export interface TfTableItemProps {
  avatar?: React.ReactNode | string;
  avatarTone?: 'brand' | 'success' | 'neutral' | 'icon';
  title: string;
  subtitle?: string;
  value?: string;
  valueTone?: 'success' | 'default';
  valueSub?: string;
  selected?: boolean;
  onClick?: () => void;
}

export const TfTableItem: React.FC<TfTableItemProps> = ({
  avatar,
  avatarTone = 'brand',
  title,
  subtitle,
  value,
  valueTone = 'default',
  valueSub,
  selected = false,
  onClick,
}) => {
  const itemClass = ['tf-list-item', selected ? 'tf-list-item--selected' : ''].filter(Boolean).join(' ');

  const avatarToneClass = avatarTone === 'success'
    ? 'avatar--success'
    : avatarTone === 'neutral'
    ? 'avatar--neutral'
    : avatarTone === 'icon'
    ? 'icon'
    : '';

  const renderAvatar = () => {
    if (typeof avatar === 'string') {
      return <div className={['avatar', avatarToneClass].filter(Boolean).join(' ')}>{avatar}</div>;
    }
    if (React.isValidElement(avatar)) {
      return <div className={['avatar icon', avatarToneClass].filter(Boolean).join(' ')}>{avatar}</div>;
    }
    return <div className={['avatar', avatarToneClass].filter(Boolean).join(' ')} />;
  };

  const valueClass = ['value', valueTone === 'success' ? 'pos' : ''].filter(Boolean).join(' ');

  return (
    <div className={itemClass} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {renderAvatar()}
      <div className="body">
        <div className="title">{title}</div>
        {subtitle && <div className="desc">{subtitle}</div>}
      </div>
      {(value || valueSub) && (
        <div className={valueClass}>
          {value}
          {valueSub && <span className="sub">{valueSub}</span>}
        </div>
      )}
    </div>
  );
};
