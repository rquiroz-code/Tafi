import React from 'react';

// ── TfStatCard ───────────────────────────────────────────────

export interface TfStatCardProps {
  label: string;
  value: string;
  trend?: string;
  trendDown?: boolean;
}

export const TfStatCard: React.FC<TfStatCardProps> = ({ label, value, trend, trendDown = false }) => (
  <div className="tf-stat">
    <div className="l">{label}</div>
    <div className="n">{value}</div>
    {trend && <div className={['d', trendDown ? 'down' : ''].filter(Boolean).join(' ')}>{trend}</div>}
  </div>
);

// ── TfActionCard ─────────────────────────────────────────────

export interface TfActionCardProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  cta?: string;
  onClick?: () => void;
}

export const TfActionCard: React.FC<TfActionCardProps> = ({
  icon,
  title,
  description,
  cta = 'Learn more →',
  onClick,
}) => (
  <div className="tf-action-card" onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
    {icon && <div className="ic">{icon}</div>}
    <h4>{title}</h4>
    {description && <p>{description}</p>}
    <span className="arrow">{cta}</span>
  </div>
);

// ── TfPromoCard ──────────────────────────────────────────────

export interface TfPromoCardProps {
  tag?: string;
  title: React.ReactNode;
  description?: string;
  illustration?: React.ReactNode;
  children?: React.ReactNode;
}

export const TfPromoCard: React.FC<TfPromoCardProps> = ({
  tag,
  title,
  description,
  illustration,
  children,
}) => (
  <div className="tf-promo-card">
    <div>
      {tag && <span className="tag">{tag}</span>}
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      {children}
    </div>
    {illustration && <div className="ill">{illustration}</div>}
  </div>
);

// ── TfCreditCard ─────────────────────────────────────────────

export interface TfCreditCardProps {
  variant?: 'dark' | 'rosa';
  number: string;
  holder: string;
  expiry: string;
  logo?: React.ReactNode;
}

export const TfCreditCard: React.FC<TfCreditCardProps> = ({
  variant = 'dark',
  number,
  holder,
  expiry,
  logo,
}) => {
  const cardClass = ['tf-credit-card', variant === 'rosa' ? 'tf-credit-card--rosa' : ''].filter(Boolean).join(' ');

  return (
    <div className={cardClass}>
      <div className="top">
        <div className="chip" />
        {logo && logo}
      </div>
      <div className="num">{number}</div>
      <div className="holder">
        <span>{holder}</span>
        <span>{expiry}</span>
      </div>
    </div>
  );
};
