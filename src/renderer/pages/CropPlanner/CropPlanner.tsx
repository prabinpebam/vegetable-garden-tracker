import React, { useEffect, useState } from 'react';
import styles from './CropPlanner.module.css';
import { Card, Badge, Button, Select } from '../../components/ui';
import { useGardenStore } from '../../stores/gardenStore';
import { Crop, Zone } from '@shared/types';

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const ZONE_OPTIONS = [
  { value: 'all', label: 'All Zones' },
  { value: 'a', label: 'Zone A - Trellis' },
  { value: 'b', label: 'Zone B - Fruiting' },
  { value: 'c', label: 'Zone C - Leafy' },
  { value: 'd', label: 'Zone D - Root' },
  { value: 'e', label: 'Zone E - Perennials' },
];

const SEASON_OPTIONS = [
  { value: 'all', label: 'All Seasons' },
  { value: 'kharif', label: 'Kharif (Jun-Oct)' },
  { value: 'rabi', label: 'Rabi (Nov-Feb)' },
  { value: 'summer', label: 'Summer (Mar-May)' },
];

function getCurrentMonth(): number {
  return new Date().getMonth() + 1;
}

function isInSeason(crop: Crop, month: number): boolean {
  if (crop.best_season_start <= crop.best_season_end) {
    return month >= crop.best_season_start && month <= crop.best_season_end;
  }
  return month >= crop.best_season_start || month <= crop.best_season_end;
}

export const CropPlanner: React.FC = () => {
  const { crops, loadCrops } = useGardenStore();
  const [zoneFilter, setZoneFilter] = useState('all');
  const [seasonFilter, setSeasonFilter] = useState('all');
  const currentMonth = getCurrentMonth();

  useEffect(() => {
    loadCrops();
  }, []);

  const filteredCrops = crops.filter((crop) => {
    if (zoneFilter !== 'all' && crop.recommended_zone !== zoneFilter) return false;
    if (seasonFilter !== 'all') {
      if (seasonFilter === 'kharif' && !(crop.best_season_start >= 6 && crop.best_season_start <= 10)) return false;
      if (seasonFilter === 'rabi' && !(crop.best_season_start >= 11 || crop.best_season_start <= 2)) return false;
      if (seasonFilter === 'summer' && !(crop.best_season_start >= 3 && crop.best_season_start <= 5)) return false;
    }
    return true;
  });

  const canPlantNow = filteredCrops.filter((c) => isInSeason(c, currentMonth));
  const upcoming = filteredCrops.filter((c) => isInSeason(c, ((currentMonth % 12) + 1)));

  return (
    <div className={styles.plannerPage}>
      <div className={styles.filters}>
        <Select
          label="Zone"
          options={ZONE_OPTIONS}
          value={zoneFilter}
          onChange={setZoneFilter}
          size="sm"
        />
        <Select
          label="Season"
          options={SEASON_OPTIONS}
          value={seasonFilter}
          onChange={setSeasonFilter}
          size="sm"
        />
      </div>

      <div className={styles.sections}>
        {/* Plant Now */}
        <section>
          <h2 className={styles.sectionTitle}>
            <i className="fa-solid fa-seedling" />
            Plant Now ({MONTHS[currentMonth - 1]})
          </h2>
          <div className={styles.cropGrid}>
            {canPlantNow.length > 0 ? (
              canPlantNow.map((crop) => (
                <CropPlanCard key={crop.id} crop={crop} currentMonth={currentMonth} />
              ))
            ) : (
              <div className={styles.emptyState}>
                <p>No crops match the current filters for this month</p>
              </div>
            )}
          </div>
        </section>

        {/* Coming Up */}
        <section>
          <h2 className={styles.sectionTitle}>
            <i className="fa-solid fa-calendar" />
            Coming Up ({MONTHS[currentMonth % 12]})
          </h2>
          <div className={styles.cropGrid}>
            {upcoming.map((crop) => (
              <CropPlanCard key={crop.id} crop={crop} currentMonth={currentMonth} />
            ))}
          </div>
        </section>

        {/* Calendar View */}
        <section>
          <h2 className={styles.sectionTitle}>
            <i className="fa-solid fa-table" />
            Season Calendar
          </h2>
          <div className={styles.calendarGrid}>
            <div className={styles.calendarHeader}>
              <div className={styles.cropNameCol}>Crop</div>
              {MONTHS.map((m) => (
                <div
                  key={m}
                  className={`${styles.monthCol} ${
                    MONTHS[currentMonth - 1] === m ? styles.currentMonth : ''
                  }`}
                >
                  {m}
                </div>
              ))}
            </div>
            {filteredCrops.map((crop) => (
              <div key={crop.id} className={styles.calendarRow}>
                <div className={styles.cropNameCol}>
                  <span>{crop.name}</span>
                  <span className={styles.teluguSmall}>{crop.telugu_name}</span>
                </div>
                {MONTHS.map((_, mi) => {
                  const month = mi + 1;
                  const inSeason = isInSeason(crop, month);
                  return (
                    <div
                      key={mi}
                      className={`${styles.monthCell} ${inSeason ? styles.inSeason : ''} ${
                        month === currentMonth ? styles.currentMonth : ''
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const CropPlanCard: React.FC<{ crop: Crop; currentMonth: number }> = ({ crop, currentMonth }) => {
  const inSeason = isInSeason(crop, currentMonth);

  return (
    <Card variant="interactive" padding="md">
      <div className={styles.cropCard}>
        <div className={styles.cropCardHeader}>
          <div>
            <span className={styles.cropName}>{crop.name}</span>
            <span className={styles.cropTelugu}>{crop.telugu_name}</span>
          </div>
          <Badge variant={inSeason ? 'success' : 'default'} size="sm">
            Zone {crop.recommended_zone.toUpperCase()}
          </Badge>
        </div>
        <div className={styles.cropMeta}>
          <span>
            <i className="fa-solid fa-droplet" /> {crop.water_need}
          </span>
          <span>
            <i className="fa-solid fa-clock" /> {crop.days_to_harvest_min}–{crop.days_to_harvest_max}d
          </span>
          <span>
            <i className="fa-solid fa-arrows-left-right" /> {crop.spacing_cm}cm
          </span>
        </div>
        {crop.companion_good.length > 0 && (
          <div className={styles.companions}>
            <span className={styles.companionLabel}>Good with:</span>
            <span className={styles.companionList}>{crop.companion_good.join(', ')}</span>
          </div>
        )}
      </div>
    </Card>
  );
};
