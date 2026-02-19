import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Sidebar.module.css';
import { useThemeStore } from '../../../stores/themeStore';
import { Toggle } from '../../ui';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  route: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'fa-house', route: '/' },
  { id: 'garden', label: 'Garden Map', icon: 'fa-grip', route: '/garden' },
  { id: 'cctv', label: 'CCTV Monitor', icon: 'fa-video', route: '/cctv' },
  { id: 'planner', label: 'Crop Planner', icon: 'fa-calendar-days', route: '/planner' },
  { id: 'weather', label: 'Weather', icon: 'fa-cloud-sun', route: '/weather' },
  { id: 'meals', label: 'Meal Planner', icon: 'fa-utensils', route: '/meals' },
  { id: 'feed', label: 'Tips & Feed', icon: 'fa-lightbulb', route: '/feed' },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { theme, resolvedTheme, setTheme } = useThemeStore();

  const handleThemeToggle = (dark: boolean) => {
    setTheme(dark ? 'dark' : 'light');
  };

  return (
    <nav className={styles.sidebar} aria-label="Main navigation">
      <div className={styles.logo}>
        <i className="fa-solid fa-seedling" />
        <span className={styles.logoText}>Maa Thota</span>
        <span className={styles.logoSubtitle}>మా తోట</span>
      </div>

      <ul className={styles.navList}>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.route;
          return (
            <li key={item.id}>
              <NavLink
                to={item.route}
                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
              >
                {isActive && (
                  <motion.div
                    className={styles.activeIndicator}
                    layoutId="sidebar-active"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <i className={`fa-solid ${item.icon} ${styles.navIcon}`} />
                <span className={styles.navLabel}>{item.label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>

      <div className={styles.bottomSection}>
        <NavLink
          to="/settings"
          className={`${styles.navItem} ${
            location.pathname === '/settings' ? styles.active : ''
          }`}
        >
          {location.pathname === '/settings' && (
            <motion.div
              className={styles.activeIndicator}
              layoutId="sidebar-active"
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            />
          )}
          <i className={`fa-solid fa-gear ${styles.navIcon}`} />
          <span className={styles.navLabel}>Settings</span>
        </NavLink>

        <div className={styles.themeToggle}>
          <i className={`fa-solid ${resolvedTheme === 'dark' ? 'fa-moon' : 'fa-sun'} ${styles.themeIcon}`} />
          <Toggle
            checked={resolvedTheme === 'dark'}
            onChange={handleThemeToggle}
            size="sm"
          />
        </div>
      </div>
    </nav>
  );
};
