import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Toast.module.css';
import { useNotificationStore } from '../../../stores/notificationStore';

const ICONS: Record<string, string> = {
  success: 'fa-circle-check',
  warning: 'fa-triangle-exclamation',
  error: 'fa-circle-xmark',
  info: 'fa-circle-info',
};

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useNotificationStore();

  return (
    <div className={styles.container} aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className={`${styles.toast} ${styles[toast.variant]}`}
            role="alert"
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <i className={`fa-solid ${ICONS[toast.variant]} ${styles.icon}`} />
            <span className={styles.message}>{toast.message}</span>
            <button
              className={styles.dismiss}
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
