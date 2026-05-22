import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

// ── Types ────────────────────────────────────────────────────

export interface ToastOptions {
  description?: string;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

type ToastTone = 'success' | 'error' | 'warning' | 'info' | 'brand';

interface ToastEntry {
  id: string;
  tone: ToastTone;
  title: string;
  description?: string;
  duration: number;
  action?: { label: string; onClick: () => void };
}

// ── Context ──────────────────────────────────────────────────

interface ToastContextValue {
  toasts: ToastEntry[];
  add: (tone: ToastTone, title: string, opts?: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

// ── Icons ────────────────────────────────────────────────────

const SuccessIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const ErrorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);

const WarningIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const InfoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const BrandIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const toneIcons: Record<ToastTone, React.ReactNode> = {
  success: <SuccessIcon />,
  error: <ErrorIcon />,
  warning: <WarningIcon />,
  info: <InfoIcon />,
  brand: <BrandIcon />,
};

// ── Single Toast ─────────────────────────────────────────────

const ToastItem: React.FC<{ toast: ToastEntry; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), toast.duration);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onDismiss]);

  return (
    <div className="tf-toast">
      <div className={`tf-toast__icon tf-toast__icon--${toast.tone}`}>
        {toneIcons[toast.tone]}
      </div>
      <div className="tf-toast__body">
        <p className="tf-toast__title">{toast.title}</p>
        {toast.description && <p className="tf-toast__desc">{toast.description}</p>}
        {toast.action && (
          <div className="tf-toast__actions">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                toast.action!.onClick();
                onDismiss(toast.id);
              }}
            >
              {toast.action.label}
            </a>
          </div>
        )}
      </div>
      <button className="tf-toast__close" onClick={() => onDismiss(toast.id)} aria-label="Dismiss">
        <CloseIcon />
      </button>
    </div>
  );
};

// ── TfToastProvider ──────────────────────────────────────────

export const TfToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);

  const add = useCallback((tone: ToastTone, title: string, opts?: ToastOptions): string => {
    const id = Math.random().toString(36).slice(2);
    const entry: ToastEntry = {
      id,
      tone,
      title,
      description: opts?.description,
      duration: opts?.duration ?? 4000,
      action: opts?.action,
    };
    setToasts((prev) => [...prev, entry]);
    return id;
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, add, dismiss }}>
      {children}
      <div className="tf-toast-container">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// ── useToast hook ─────────────────────────────────────────────

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within TfToastProvider');

  return {
    success: (title: string, opts?: ToastOptions) => ctx.add('success', title, opts),
    error:   (title: string, opts?: ToastOptions) => ctx.add('error', title, opts),
    warning: (title: string, opts?: ToastOptions) => ctx.add('warning', title, opts),
    info:    (title: string, opts?: ToastOptions) => ctx.add('info', title, opts),
    brand:   (title: string, opts?: ToastOptions) => ctx.add('brand', title, opts),
    dismiss: (id: string) => ctx.dismiss(id),
  };
}

// ── TfBanner ──────────────────────────────────────────────────

export interface TfBannerProps {
  tone?: 'info' | 'success' | 'warning' | 'error';
  icon?: React.ReactNode;
  action?: { label: string; onClick: () => void };
  children?: React.ReactNode;
}

const bannerIcons: Record<string, React.ReactNode> = {
  info: <InfoIcon />,
  success: <SuccessIcon />,
  warning: <WarningIcon />,
  error: <ErrorIcon />,
};

export const TfBanner: React.FC<TfBannerProps> = ({ tone = 'info', icon, action, children }) => {
  const bannerIcon = icon !== undefined ? icon : bannerIcons[tone];

  return (
    <div className="tf-notification-banner">
      {bannerIcon && (
        <div className="tf-notification-banner__icon">{bannerIcon}</div>
      )}
      <div className="tf-notification-banner__body">{children}</div>
      {action && (
        <button
          onClick={action.onClick}
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            borderRadius: 'var(--radius-s)',
            color: 'inherit',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 600,
            padding: '6px 14px',
            whiteSpace: 'nowrap',
          }}
        >
          {action.label}
        </button>
      )}
    </div>
  );
};
