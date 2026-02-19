import React from 'react';
import styles from './ProgressRing.module.css';

export interface ProgressProps {
  value: number;
  variant?: 'ring' | 'bar';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  showLabel?: boolean;
  label?: string;
}

const RING_SIZES = { sm: 32, md: 48, lg: 64 };
const STROKE_WIDTHS = { sm: 3, md: 4, lg: 5 };

export const ProgressRing: React.FC<ProgressProps> = ({
  value,
  variant = 'ring',
  size = 'md',
  color = 'primary',
  showLabel = false,
  label,
}) => {
  const clampedValue = Math.max(0, Math.min(100, value));

  if (variant === 'bar') {
    return (
      <div className={styles.barWrapper}>
        {label && <span className={styles.barLabel}>{label}</span>}
        <div className={`${styles.barTrack} ${styles[`bar-${size}`]}`}>
          <div
            className={`${styles.barFill} ${styles[color]}`}
            style={{ width: `${clampedValue}%` }}
          />
        </div>
        {showLabel && (
          <span className={styles.barPercentage}>{Math.round(clampedValue)}%</span>
        )}
      </div>
    );
  }

  const ringSize = RING_SIZES[size];
  const strokeWidth = STROKE_WIDTHS[size];
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedValue / 100) * circumference;

  return (
    <div className={styles.ringWrapper} style={{ width: ringSize, height: ringSize }}>
      <svg viewBox={`0 0 ${ringSize} ${ringSize}`} className={styles.svg}>
        <circle
          cx={ringSize / 2}
          cy={ringSize / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border-subtle)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={ringSize / 2}
          cy={ringSize / 2}
          r={radius}
          fill="none"
          className={`${styles.ringProgress} ${styles[color]}`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`}
        />
      </svg>
      {showLabel && (
        <span className={`${styles.ringLabel} ${styles[`label-${size}`]}`}>
          {label || `${Math.round(clampedValue)}%`}
        </span>
      )}
    </div>
  );
};
