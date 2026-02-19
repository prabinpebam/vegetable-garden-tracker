import React, { useId } from 'react';
import styles from './Input.module.css';

export interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'number' | 'date' | 'search';
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  icon?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  error,
  helperText,
  icon,
  disabled = false,
  size = 'md',
  className = '',
}) => {
  const id = useId();

  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <div
        className={[
          styles.inputWrapper,
          styles[size],
          error ? styles.error : '',
          disabled ? styles.disabled : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {icon && <i className={`fa-solid fa-${icon} ${styles.icon}`} />}
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={styles.input}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
        />
      </div>
      {error && (
        <span id={`${id}-error`} className={styles.errorText} role="alert">
          {error}
        </span>
      )}
      {!error && helperText && (
        <span id={`${id}-helper`} className={styles.helperText}>
          {helperText}
        </span>
      )}
    </div>
  );
};
