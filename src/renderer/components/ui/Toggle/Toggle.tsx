import React from 'react';
import { motion } from 'framer-motion';
import styles from './Toggle.module.css';

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  size = 'md',
  disabled = false,
}) => {
  const handleToggle = () => {
    if (!disabled) onChange(!checked);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <div className={`${styles.wrapper} ${disabled ? styles.disabled : ''}`}>
      <div
        role="switch"
        aria-checked={checked}
        aria-label={label}
        tabIndex={disabled ? -1 : 0}
        className={`${styles.track} ${styles[size]} ${
          checked ? styles.checked : ''
        }`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
      >
        <motion.div
          className={styles.thumb}
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
};
