import React, { useEffect, useState } from 'react';
import styles from './Settings.module.css';
import { Card, Input, Toggle, Button, Select } from '../../components/ui';
import { useThemeStore } from '../../stores/themeStore';
import { useNotificationStore } from '../../stores/notificationStore';
import { ipcInvoke } from '../../utils/ipc';
import { AppSettings } from '@shared/types';

export const Settings: React.FC = () => {
  const { theme, setTheme } = useThemeStore();
  const { addToast } = useNotificationStore();
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'system',
    garden_width: 15,
    garden_length: 20,
    location: 'Hyderabad, India',
    watering_morning_time: '06:00',
    watering_evening_time: '18:00',
    auto_adjust_weather: true,
    notify_watering: true,
    notify_harvest: true,
    notify_weather: true,
    notify_meal_plan: true,
    onboarding_completed: true,
  });

  useEffect(() => {
    ipcInvoke<AppSettings>('db:settings:getAll').then((s) => {
      if (s) setSettings(s);
    });
  }, []);

  const updateSetting = async (key: keyof AppSettings, value: string | boolean | number) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    await ipcInvoke<void>('db:settings:set', key, String(value));
  };

  const handleThemeChange = (value: string) => {
    setTheme(value as 'light' | 'dark' | 'system');
    updateSetting('theme', value);
  };

  const handleSave = () => {
    addToast({ message: 'Settings saved successfully!', variant: 'success', duration: 3000 });
  };

  return (
    <div className={styles.settingsPage}>
      {/* Appearance */}
      <Card padding="lg">
        <h2 className={styles.sectionTitle}>
          <i className="fa-solid fa-palette" />
          Appearance
        </h2>
        <div className={styles.settingsGroup}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Theme</span>
              <span className={styles.settingDescription}>Choose your preferred color scheme</span>
            </div>
            <Select
              options={[
                { value: 'light', label: 'Light', icon: 'sun' },
                { value: 'dark', label: 'Dark', icon: 'moon' },
                { value: 'system', label: 'System', icon: 'desktop' },
              ]}
              value={theme}
              onChange={handleThemeChange}
              size="sm"
            />
          </div>
        </div>
      </Card>

      {/* Garden */}
      <Card padding="lg">
        <h2 className={styles.sectionTitle}>
          <i className="fa-solid fa-grip" />
          Garden
        </h2>
        <div className={styles.settingsGroup}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Garden Width (ft)</span>
              <span className={styles.settingDescription}>Width of your garden plot</span>
            </div>
            <Input
              type="number"
              value={String(settings.garden_width)}
              onChange={(v) => updateSetting('garden_width', Number(v))}
              size="sm"
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Garden Length (ft)</span>
              <span className={styles.settingDescription}>Length of your garden plot</span>
            </div>
            <Input
              type="number"
              value={String(settings.garden_length)}
              onChange={(v) => updateSetting('garden_length', Number(v))}
              size="sm"
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Location</span>
              <span className={styles.settingDescription}>For weather & crop recommendations</span>
            </div>
            <Input
              value={settings.location}
              onChange={(v) => updateSetting('location', v)}
              size="sm"
            />
          </div>
        </div>
      </Card>

      {/* Watering */}
      <Card padding="lg">
        <h2 className={styles.sectionTitle}>
          <i className="fa-solid fa-droplet" />
          Watering Schedule
        </h2>
        <div className={styles.settingsGroup}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Morning Watering</span>
              <span className={styles.settingDescription}>Reminder time for morning watering</span>
            </div>
            <Input
              type="text"
              value={settings.watering_morning_time}
              onChange={(v) => updateSetting('watering_morning_time', v)}
              size="sm"
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Evening Watering</span>
              <span className={styles.settingDescription}>Reminder time for evening watering</span>
            </div>
            <Input
              type="text"
              value={settings.watering_evening_time}
              onChange={(v) => updateSetting('watering_evening_time', v)}
              size="sm"
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Auto-adjust for Weather</span>
              <span className={styles.settingDescription}>Skip watering reminders on rainy days</span>
            </div>
            <Toggle
              checked={settings.auto_adjust_weather}
              onChange={(v) => updateSetting('auto_adjust_weather', v)}
            />
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card padding="lg">
        <h2 className={styles.sectionTitle}>
          <i className="fa-solid fa-bell" />
          Notifications
        </h2>
        <div className={styles.settingsGroup}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Watering Reminders</span>
              <span className={styles.settingDescription}>Get notified when it's time to water</span>
            </div>
            <Toggle
              checked={settings.notify_watering}
              onChange={(v) => updateSetting('notify_watering', v)}
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Harvest Alerts</span>
              <span className={styles.settingDescription}>Notification when crops are ready</span>
            </div>
            <Toggle
              checked={settings.notify_harvest}
              onChange={(v) => updateSetting('notify_harvest', v)}
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Weather Alerts</span>
              <span className={styles.settingDescription}>Extreme weather warnings</span>
            </div>
            <Toggle
              checked={settings.notify_weather}
              onChange={(v) => updateSetting('notify_weather', v)}
            />
          </div>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingLabel}>Meal Plan Reminders</span>
              <span className={styles.settingDescription}>Weekly meal planning suggestions</span>
            </div>
            <Toggle
              checked={settings.notify_meal_plan}
              onChange={(v) => updateSetting('notify_meal_plan', v)}
            />
          </div>
        </div>
      </Card>

      {/* About */}
      <Card padding="lg">
        <h2 className={styles.sectionTitle}>
          <i className="fa-solid fa-info-circle" />
          About
        </h2>
        <div className={styles.aboutSection}>
          <div className={styles.appLogo}>
            <i className="fa-solid fa-seedling" />
            <div>
              <span className={styles.appName}>Maa Thota (మా తోట)</span>
              <span className={styles.appVersion}>v1.0.0</span>
            </div>
          </div>
          <p className={styles.appDescription}>
            A personal vegetable garden tracker for a 15ft × 20ft plot in
            Hyderabad, India. Track crops, monitor weather, plan meals, and grow
            your own food.
          </p>
        </div>
      </Card>

      <div className={styles.saveBar}>
        <Button variant="primary" icon="floppy-disk" onClick={handleSave}>
          Save Settings
        </Button>
      </div>
    </div>
  );
};
