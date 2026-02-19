import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Dashboard.module.css';
import { Card, Badge, ProgressRing, Button } from '../../components/ui';
import { useGardenStore } from '../../stores/gardenStore';
import { useNotificationStore } from '../../stores/notificationStore';
import { ipcInvoke } from '../../utils/ipc';
import { WeatherData, Harvest, WateringLog } from '@shared/types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { plantings, crops, loadCrops, loadPlantings } = useGardenStore();
  const { notifications } = useNotificationStore();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [recentHarvests, setRecentHarvests] = useState<Harvest[]>([]);
  const [recentWaterings, setRecentWaterings] = useState<WateringLog[]>([]);

  useEffect(() => {
    loadCrops();
    loadPlantings();
    ipcInvoke<WeatherData | null>('db:weather:getCurrent').then(setWeather);
    ipcInvoke<Harvest[]>('db:harvests:getAll').then((h) => setRecentHarvests(h.slice(0, 5)));
    ipcInvoke<WateringLog[]>('db:watering:getRecent', 5).then(setRecentWaterings);
  }, []);

  const activePlantings = plantings.filter(
    (p) => p.growth_stage !== 'harvested' && p.growth_stage !== 'removed'
  );
  const harvestReady = plantings.filter((p) => p.growth_stage === 'harvest_ready');
  const totalCropsGrowing = activePlantings.length;

  return (
    <motion.div
      className={styles.dashboard}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Quick Stats */}
      <motion.div className={styles.statsRow} variants={itemVariants}>
        <Card variant="elevated" padding="md">
          <div className={styles.statCard}>
            <i className="fa-solid fa-seedling" />
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{totalCropsGrowing}</span>
              <span className={styles.statLabel}>Growing</span>
            </div>
          </div>
        </Card>
        <Card variant="elevated" padding="md">
          <div className={styles.statCard}>
            <i className="fa-solid fa-basket-shopping" />
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{harvestReady.length}</span>
              <span className={styles.statLabel}>Harvest Ready</span>
            </div>
          </div>
        </Card>
        <Card variant="elevated" padding="md">
          <div className={styles.statCard}>
            <i className="fa-solid fa-droplet" />
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{recentWaterings.length}</span>
              <span className={styles.statLabel}>Watered Today</span>
            </div>
          </div>
        </Card>
        <Card variant="elevated" padding="md">
          <div className={styles.statCard}>
            <i className="fa-solid fa-temperature-half" />
            <div className={styles.statInfo}>
              <span className={styles.statValue}>
                {weather ? `${weather.temp_current ?? weather.temp_high}°C` : '--'}
              </span>
              <span className={styles.statLabel}>{weather?.condition || 'Weather'}</span>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className={styles.mainGrid}>
        {/* Garden Overview */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Garden Overview</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/garden')}>
                View Map
              </Button>
            </div>
            <div className={styles.gardenOverview}>
              {activePlantings.length > 0 ? (
                <div className={styles.plantingsList}>
                  {activePlantings.slice(0, 8).map((p) => {
                    const crop = crops.find((c) => c.id === p.crop_id);
                    return (
                      <div key={p.id} className={styles.plantingItem}>
                        <div className={styles.plantingInfo}>
                          <span className={styles.plantingName}>{crop?.name || 'Unknown'}</span>
                          <Badge
                            variant={
                              p.growth_stage === 'harvest_ready'
                                ? 'harvest'
                                : p.health_status === 'good'
                                ? 'success'
                                : 'warning'
                            }
                            size="sm"
                          >
                            {p.growth_stage.replace('_', ' ')}
                          </Badge>
                        </div>
                        <ProgressRing
                          value={p.growth_percentage}
                          variant="bar"
                          size="sm"
                          color={p.growth_stage === 'harvest_ready' ? 'warning' : 'success'}
                        />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <i className="fa-solid fa-seedling" />
                  <p>No crops planted yet</p>
                  <Button variant="primary" size="sm" onClick={() => navigate('/garden')}>
                    Plant Your First Crop
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Weather Widget */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Weather</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/weather')}>
                Details
              </Button>
            </div>
            {weather ? (
              <div className={styles.weatherContent}>
                <div className={styles.weatherMain}>
                  <i className={`fa-solid fa-${weather.icon || 'cloud-sun'} ${styles.weatherIcon}`} />
                  <div>
                    <span className={styles.weatherTemp}>
                      {weather.temp_current ?? weather.temp_high}°C
                    </span>
                    <span className={styles.weatherCondition}>{weather.condition}</span>
                  </div>
                </div>
                <div className={styles.weatherDetails}>
                  <div className={styles.weatherDetail}>
                    <i className="fa-solid fa-droplet" />
                    <span>{weather.humidity}%</span>
                  </div>
                  <div className={styles.weatherDetail}>
                    <i className="fa-solid fa-wind" />
                    <span>{weather.wind_speed} km/h</span>
                  </div>
                  <div className={styles.weatherDetail}>
                    <i className="fa-solid fa-cloud-rain" />
                    <span>{weather.rain_chance}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.emptyState}>
                <i className="fa-solid fa-cloud" />
                <p>Weather data unavailable</p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <h2 className={styles.sectionTitle}>Notifications</h2>
            {notifications.length > 0 ? (
              <div className={styles.notificationsList}>
                {notifications.slice(0, 5).map((n) => (
                  <div key={n.id} className={styles.notificationItem}>
                    <Badge
                      variant={
                        n.priority === 'urgent'
                          ? 'danger'
                          : n.priority === 'high'
                          ? 'warning'
                          : 'info'
                      }
                      size="sm"
                      dot
                    >
                      {n.type.replace('_', ' ')}
                    </Badge>
                    <span className={styles.notificationMessage}>{n.message}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <i className="fa-solid fa-bell-slash" />
                <p>No new notifications</p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <h2 className={styles.sectionTitle}>Quick Actions</h2>
            <div className={styles.quickActions}>
              <Button variant="primary" icon="seedling" onClick={() => navigate('/garden')}>
                Plant Crop
              </Button>
              <Button variant="secondary" icon="droplet" onClick={() => navigate('/garden')}>
                Log Watering
              </Button>
              <Button variant="secondary" icon="calendar-days" onClick={() => navigate('/planner')}>
                Plan Season
              </Button>
              <Button variant="secondary" icon="utensils" onClick={() => navigate('/meals')}>
                Plan Meals
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};
