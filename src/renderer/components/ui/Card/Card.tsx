import React from 'react';
import { motion } from 'framer-motion';
import styles from './Card.module.css';

export interface CardProps {
  variant?: 'default' | 'elevated' | 'interactive';
  zone?: 'a' | 'b' | 'c' | 'd' | 'e';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  zone,
  padding = 'md',
  children,
  onClick,
  className = '',
}) => {
  const classNames = [
    styles.card,
    styles[variant],
    styles[`padding-${padding}`],
    zone ? styles[`zone-${zone}`] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const Component = variant === 'interactive' ? motion.div : 'div';
  const motionProps =
    variant === 'interactive'
      ? {
          whileHover: { y: -2, boxShadow: 'var(--shadow-md)' },
          transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
        }
      : {};

  return (
    <Component
      className={classNames}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...motionProps}
    >
      {children}
    </Component>
  );
};
