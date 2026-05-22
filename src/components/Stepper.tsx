import React from 'react';

// ── TfStepper (quantity stepper) ─────────────────────────────

export interface TfStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export const TfStepper: React.FC<TfStepperProps> = ({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
}) => {
  const decrement = () => {
    const next = value - step;
    if (next >= min) onChange(next);
  };

  const increment = () => {
    const next = value + step;
    if (next <= max) onChange(next);
  };

  return (
    <div className="tf-stepper">
      <button onClick={decrement} disabled={value <= min} aria-label="Decrease">
        −
      </button>
      <span className="val">{value}</span>
      <button onClick={increment} disabled={value >= max} aria-label="Increase">
        +
      </button>
    </div>
  );
};

// ── TfProgressStepper ────────────────────────────────────────

export interface TfProgressStepperProps {
  steps: string[];
  current: number; // 0-indexed
}

export const TfProgressStepper: React.FC<TfProgressStepperProps> = ({ steps, current }) => {
  return (
    <div className="tf-progress-stepper">
      {steps.map((label, i) => {
        const isDone = i < current;
        const isCurrent = i === current;
        const stepClass = ['step', isDone ? 'step--done' : '', isCurrent ? 'step--current' : '']
          .filter(Boolean)
          .join(' ');
        const barDone = i < current;

        return (
          <React.Fragment key={i}>
            <div className={stepClass}>
              <div className="dot">
                {!isDone && <span className="n">{i + 1}</span>}
              </div>
              <span className="lbl">{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={['bar', barDone ? 'bar--done' : ''].filter(Boolean).join(' ')} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
