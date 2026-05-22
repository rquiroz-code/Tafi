import React, { createContext, useContext } from 'react';

// ── Context ──────────────────────────────────────────────────

interface TfTabsContextValue {
  value: string;
  onChange: (value: string) => void;
  variant: 'pill' | 'underline';
}

const TfTabsContext = createContext<TfTabsContextValue | null>(null);

function useTfTabsContext() {
  const ctx = useContext(TfTabsContext);
  if (!ctx) throw new Error('TfTabs.Tab must be used inside TfTabs');
  return ctx;
}

// ── TfTabs.Tab ───────────────────────────────────────────────

interface TfTabProps {
  value: string;
  count?: number;
  children: React.ReactNode;
}

const Tab: React.FC<TfTabProps> = ({ value, count, children }) => {
  const { value: activeValue, onChange } = useTfTabsContext();
  const isActive = activeValue === value;

  return (
    <button
      className={isActive ? 'active' : ''}
      onClick={() => onChange(value)}
      type="button"
      role="tab"
      aria-selected={isActive}
    >
      {children}
      {count !== undefined && <span className="count">{count}</span>}
    </button>
  );
};

// ── TfTabs ───────────────────────────────────────────────────

interface TfTabsProps {
  variant?: 'pill' | 'underline';
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}

type TfTabsComponent = React.FC<TfTabsProps> & { Tab: typeof Tab };

export const TfTabs: TfTabsComponent = ({ variant = 'pill', value, onChange, children }) => {
  const containerClass = variant === 'pill' ? 'tf-tabs-pill' : 'tf-tabs-underline';

  return (
    <TfTabsContext.Provider value={{ value, onChange, variant }}>
      <div className={containerClass} role="tablist">
        {children}
      </div>
    </TfTabsContext.Provider>
  );
};

TfTabs.Tab = Tab;
