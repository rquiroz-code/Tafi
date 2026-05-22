import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface TfModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  wide?: boolean;
  tone?: 'brand' | 'success' | 'error' | 'warning';
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

const ModalActions: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="tf-modal__actions">{children}</div>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const TfModal: React.FC<TfModalProps> & { Actions: typeof ModalActions } = ({
  open,
  onClose,
  title,
  description,
  wide = false,
  tone,
  icon,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const modalClasses = ['tf-modal', wide ? 'tf-modal--wide' : ''].filter(Boolean).join(' ');

  const content = (
    <div
      className="tf-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={modalClasses} role="dialog" aria-modal="true">
        <button className="tf-modal__close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>

        {icon && (
          <div className={['tf-modal__icon', tone ? `tf-modal__icon--${tone}` : ''].filter(Boolean).join(' ')}>
            {icon}
          </div>
        )}

        {title && <h2 className="tf-modal__title">{title}</h2>}
        {description && <p className="tf-modal__body">{description}</p>}
        {children}
      </div>
    </div>
  );

  return createPortal(content, document.body);
};

TfModal.Actions = ModalActions;
