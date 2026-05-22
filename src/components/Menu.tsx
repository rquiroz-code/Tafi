import React, { useState, useEffect, useRef } from 'react';

// ── Sub-components ───────────────────────────────────────────

const MenuSection: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="tf-menu__section">{children}</div>
);

const MenuLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="tf-menu__label">{children}</div>
);

interface MenuItemProps {
  icon?: React.ReactNode;
  shortcut?: string;
  variant?: 'default' | 'danger';
  active?: boolean;
  onSelect?: () => void;
  children: React.ReactNode;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, shortcut, variant = 'default', active, onSelect, children }) => {
  const classes = [
    'tf-menu__item',
    variant === 'danger' ? 'tf-menu__item--danger' : '',
    active ? 'tf-menu__item--active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={onSelect} role="menuitem" tabIndex={0}>
      {icon && icon}
      <span style={{ flex: 1 }}>{children}</span>
      {shortcut && <span className="shortcut">{shortcut}</span>}
    </div>
  );
};

const MenuDivider: React.FC = () => (
  <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
);

// ── TfMenu ───────────────────────────────────────────────────

interface TfMenuProps {
  trigger: React.ReactNode;
  children?: React.ReactNode;
}

type TfMenuComponent = React.FC<TfMenuProps> & {
  Section: typeof MenuSection;
  Label: typeof MenuLabel;
  Item: typeof MenuItem;
  Divider: typeof MenuDivider;
};

export const TfMenu: TfMenuComponent = ({ trigger, children }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeydown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeydown);
    };
  }, [open]);

  return (
    <div ref={containerRef} style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setOpen((prev) => !prev)} style={{ cursor: 'pointer' }}>
        {trigger}
      </div>
      {open && (
        <div
          className="tf-menu"
          role="menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            zIndex: 500,
          }}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
};

TfMenu.Section = MenuSection;
TfMenu.Label = MenuLabel;
TfMenu.Item = MenuItem;
TfMenu.Divider = MenuDivider;
