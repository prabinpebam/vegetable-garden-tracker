import React, { useState, useEffect, useCallback } from 'react';
import styles from './TitleBar.module.css';
import { ipcInvoke } from '../../../utils/ipc';

export const TitleBar: React.FC = () => {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    // Get initial maximized state
    ipcInvoke<boolean>('window:isMaximized').then(setIsMaximized).catch(() => {});

    // Listen for maximize/unmaximize events from main process
    if (window.electronAPI?.onMaximizeChange) {
      window.electronAPI.onMaximizeChange(setIsMaximized);
    }
  }, []);

  const handleMinimize = useCallback(() => {
    ipcInvoke('window:minimize');
  }, []);

  const handleMaximize = useCallback(() => {
    ipcInvoke('window:maximize');
    setIsMaximized((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    ipcInvoke('window:close');
  }, []);

  return (
    <div className={styles.titleBar}>
      <div className={styles.dragRegion}>
        <div className={styles.appIcon}>
          <i className="fa-solid fa-seedling" />
        </div>
        <span className={styles.title}>Maa Thota</span>
        <span className={styles.titleTelugu}>మా తోట</span>
      </div>

      <div className={styles.windowControls}>
        <button
          className={styles.controlBtn}
          onClick={handleMinimize}
          aria-label="Minimize"
          tabIndex={-1}
        >
          <svg width="10" height="1" viewBox="0 0 10 1">
            <rect width="10" height="1" fill="currentColor" />
          </svg>
        </button>
        <button
          className={styles.controlBtn}
          onClick={handleMaximize}
          aria-label={isMaximized ? 'Restore' : 'Maximize'}
          tabIndex={-1}
        >
          {isMaximized ? (
            <svg width="10" height="10" viewBox="0 0 10 10">
              <path
                d="M2 0v2H0v8h8V8h2V0H2zm6 8H1V3h7v5zM9 7V1H3v1h5v5h1z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10">
              <rect
                x="0.5"
                y="0.5"
                width="9"
                height="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          )}
        </button>
        <button
          className={`${styles.controlBtn} ${styles.closeBtn}`}
          onClick={handleClose}
          aria-label="Close"
          tabIndex={-1}
        >
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path
              d="M1 0L0 1l4 4-4 4 1 1 4-4 4 4 1-1-4-4 4-4-1-1-4 4z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
