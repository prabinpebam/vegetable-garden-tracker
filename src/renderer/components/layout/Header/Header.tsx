import React from 'react';
import { useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import { useNotificationStore } from '../../../stores/notificationStore';

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Overview of your garden' },
  '/garden': { title: 'Garden Map', subtitle: '15ft × 20ft plot' },
  '/cctv': { title: 'CCTV Monitor', subtitle: 'Live garden view' },
  '/planner': { title: 'Crop Planner', subtitle: 'Plan your seasons' },
  '/weather': { title: 'Weather', subtitle: 'Hyderabad forecast' },
  '/meals': { title: 'Meal Planner', subtitle: 'Cook from your garden' },
  '/feed': { title: 'Tips & Feed', subtitle: 'Learn & grow' },
  '/settings': { title: 'Settings', subtitle: 'App preferences' },
};

export const Header: React.FC = () => {
  const location = useLocation();
  const { unreadCount } = useNotificationStore();
  const pageInfo = PAGE_TITLES[location.pathname] || { title: 'Maa Thota', subtitle: '' };

  return (
    <header className={styles.header}>
      <div className={styles.titleSection}>
        <h1 className={styles.title}>{pageInfo.title}</h1>
        <span className={styles.subtitle}>{pageInfo.subtitle}</span>
      </div>

      <div className={styles.actions}>
        <button className={styles.actionBtn} aria-label="Search">
          <i className="fa-solid fa-magnifying-glass" />
        </button>
        <button className={styles.actionBtn} aria-label="Notifications">
          <i className="fa-solid fa-bell" />
          {unreadCount > 0 && (
            <span className={styles.badge}>{unreadCount > 9 ? '9+' : unreadCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};
