import React from 'react';

// ── TfSlider ─────────────────────────────────────────────────

export interface TfSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (v: number) => string;
  showLabels?: boolean;
}

export const TfSlider: React.FC<TfSliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format = (v) => String(v),
  showLabels = false,
}) => {
  return (
    <div style={{ width: '100%' }}>
      <input
        type="range"
        className="tf-slider"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {showLabels && (
        <div className="tf-slider-labels">
          <span>{format(min)}</span>
          <span>{format(value)}</span>
          <span>{format(max)}</span>
        </div>
      )}
    </div>
  );
};

// ── TfSliderTrack (custom visual track) ──────────────────────

export interface TfSliderTrackProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (v: number) => string;
  showLabels?: boolean;
}

export const TfSliderTrack: React.FC<TfSliderTrackProps> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format = (v) => String(v),
  showLabels = false,
}) => {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div style={{ width: '100%', position: 'relative', paddingBottom: '8px' }}>
      <div className="tf-slider-track">
        <div className="fill" style={{ width: `${pct}%` }} />
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          opacity: 0,
          cursor: 'pointer',
          height: '100%',
        }}
      />
      {showLabels && (
        <div className="tf-slider-labels">
          <span>{format(min)}</span>
          <span>{format(value)}</span>
          <span>{format(max)}</span>
        </div>
      )}
    </div>
  );
};
