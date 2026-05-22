import React from 'react';

// ── TfTextField ──────────────────────────────────────────────
export interface TfTextFieldProps {
  label?: string;
  helper?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  type?: string;
  name?: string;
  id?: string;
}

export const TfTextField: React.FC<TfTextFieldProps> = ({
  label,
  helper,
  error,
  leadingIcon,
  value,
  onChange,
  placeholder,
  disabled,
  type = 'text',
  name,
  id,
}) => {
  const inputClass = ['tf-input', error ? 'tf-input--error' : ''].filter(Boolean).join(' ');
  const inputId = id || name;

  return (
    <div className="tf-field">
      {label && (
        <label className="tf-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      {leadingIcon ? (
        <div className="tf-input-group">
          <span className="tf-input-group__icon">{leadingIcon}</span>
          <input
            id={inputId}
            name={name}
            className={inputClass}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
          />
        </div>
      ) : (
        <input
          id={inputId}
          name={name}
          className={inputClass}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
        />
      )}
      {(helper || error) && (
        <p className={['tf-field__helper', error ? 'tf-field__helper--error' : ''].filter(Boolean).join(' ')}>
          {error || helper}
        </p>
      )}
    </div>
  );
};

// ── TfSelect ─────────────────────────────────────────────────
export interface TfSelectProps {
  label?: string;
  helper?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
}

export const TfSelect: React.FC<TfSelectProps> = ({
  label,
  helper,
  error,
  options,
  value,
  onChange,
  disabled,
  name,
  id,
}) => {
  const selectClass = ['tf-select', error ? 'tf-input--error' : ''].filter(Boolean).join(' ');
  const selectId = id || name;

  return (
    <div className="tf-field">
      {label && (
        <label className="tf-field__label" htmlFor={selectId}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        className={selectClass}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {(helper || error) && (
        <p className={['tf-field__helper', error ? 'tf-field__helper--error' : ''].filter(Boolean).join(' ')}>
          {error || helper}
        </p>
      )}
    </div>
  );
};

// ── TfTextArea ───────────────────────────────────────────────
export interface TfTextAreaProps {
  label?: string;
  helper?: string;
  error?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  name?: string;
  id?: string;
}

export const TfTextArea: React.FC<TfTextAreaProps> = ({
  label,
  helper,
  error,
  value,
  onChange,
  placeholder,
  disabled,
  rows,
  name,
  id,
}) => {
  const textareaClass = ['tf-textarea', error ? 'tf-input--error' : ''].filter(Boolean).join(' ');
  const textareaId = id || name;

  return (
    <div className="tf-field">
      {label && (
        <label className="tf-field__label" htmlFor={textareaId}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        name={name}
        className={textareaClass}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
      />
      {(helper || error) && (
        <p className={['tf-field__helper', error ? 'tf-field__helper--error' : ''].filter(Boolean).join(' ')}>
          {error || helper}
        </p>
      )}
    </div>
  );
};

// ── TfCheckbox ───────────────────────────────────────────────
export interface TfCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children?: React.ReactNode;
  disabled?: boolean;
}

export const TfCheckbox: React.FC<TfCheckboxProps> = ({ checked, onChange, children, disabled }) => {
  const boxClass = ['tf-checkbox', checked ? 'tf-checkbox--checked' : ''].filter(Boolean).join(' ');

  return (
    <label className="tf-control-row" style={{ opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => !disabled && onChange(e.target.checked)}
        disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
      />
      <span className={boxClass} />
      {children}
    </label>
  );
};

// ── TfRadio ──────────────────────────────────────────────────
export interface TfRadioProps {
  checked: boolean;
  onChange: (value: string) => void;
  children?: React.ReactNode;
  disabled?: boolean;
  name?: string;
  value?: string;
}

export const TfRadio: React.FC<TfRadioProps> = ({ checked, onChange, children, disabled, name, value }) => {
  const radioClass = ['tf-radio', checked ? 'tf-radio--checked' : ''].filter(Boolean).join(' ');

  return (
    <label className="tf-control-row" style={{ opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => !disabled && value !== undefined && onChange(value)}
        disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
      />
      <span className={radioClass} />
      {children}
    </label>
  );
};

// ── TfToggle ─────────────────────────────────────────────────
export interface TfToggleProps {
  on: boolean;
  onChange: (on: boolean) => void;
  children?: React.ReactNode;
  disabled?: boolean;
}

export const TfToggle: React.FC<TfToggleProps> = ({ on, onChange, children, disabled }) => {
  const toggleClass = ['tf-toggle', on ? 'tf-toggle--on' : ''].filter(Boolean).join(' ');

  return (
    <label className="tf-control-row" style={{ opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
      <span
        className={toggleClass}
        role="switch"
        aria-checked={on}
        onClick={() => !disabled && onChange(!on)}
      />
      {children}
    </label>
  );
};
