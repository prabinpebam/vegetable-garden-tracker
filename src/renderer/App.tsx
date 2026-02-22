import React, { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Sidebar, Header, TitleBar } from './components/layout';
import { ToastContainer } from './components/ui';
import { Dashboard } from './pages/Dashboard';
import { GardenMap } from './pages/GardenMap';
import { CCTVMonitor } from './pages/CCTVMonitor';
import { CropPlanner } from './pages/CropPlanner';
import { Weather } from './pages/Weather';
import { MealPlanner } from './pages/MealPlanner';
import { TipsFeed } from './pages/TipsFeed';
import { Settings } from './pages/Settings';
import { useThemeStore } from './stores/themeStore';
import { useNotificationStore } from './stores/notificationStore';
import styles from './App.module.css';

const App: React.FC = () => {
  const { initTheme } = useThemeStore();
  const { loadNotifications } = useNotificationStore();

  useEffect(() => {
    initTheme();
    loadNotifications();
  }, []);

  return (
    <HashRouter>
      <div className={styles.app}>
        <TitleBar />
        <div className={styles.appBody}>
          <Sidebar />
          <div className={styles.mainArea}>
            <Header />
            <main className={styles.content}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/garden" element={<GardenMap />} />
                <Route path="/cctv" element={<CCTVMonitor />} />
                <Route path="/planner" element={<CropPlanner />} />
                <Route path="/weather" element={<Weather />} />
                <Route path="/meals" element={<MealPlanner />} />
                <Route path="/feed" element={<TipsFeed />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        </div>
        <ToastContainer />
      </div>
    </HashRouter>
  );
};

export default App;
