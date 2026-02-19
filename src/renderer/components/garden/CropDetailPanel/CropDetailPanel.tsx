import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CropDetailPanel.module.css';
import { useGardenStore } from '../../../stores/gardenStore';
import { Button, Badge, ProgressRing } from '../../ui';
import { format } from 'date-fns';

export const CropDetailPanel: React.FC = () => {
  const { selectedCell, plantings, crops, clearSelection, getPlantingAtCell, getCropById } =
    useGardenStore();

  if (!selectedCell) return null;

  const planting = getPlantingAtCell(selectedCell.row, selectedCell.col);
  const crop = planting ? getCropById(planting.crop_id) : null;

  return (
    <AnimatePresence>
      {selectedCell && (
        <motion.aside
          className={styles.panel}
          initial={{ x: 320 }}
          animate={{ x: 0 }}
          exit={{ x: 320 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className={styles.header}>
            <h3 className={styles.title}>
              {crop ? crop.name : `Cell (${selectedCell.row}, ${selectedCell.col})`}
            </h3>
            <button className={styles.closeBtn} onClick={clearSelection} aria-label="Close panel">
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          {crop && planting ? (
            <div className={styles.content}>
              <div className={styles.cropHeader}>
                <span className={styles.teluguName}>{crop.telugu_name}</span>
                <Badge variant={planting.health_status === 'good' ? 'success' : planting.health_status === 'fair' ? 'warning' : 'danger'}>
                  {planting.health_status}
                </Badge>
              </div>

              <div className={styles.progressSection}>
                <ProgressRing
                  value={planting.growth_percentage}
                  size="lg"
                  color="success"
                  showLabel
                />
                <div className={styles.stageInfo}>
                  <span className={styles.stageLabel}>Growth Stage</span>
                  <span className={styles.stageValue}>
                    {planting.growth_stage.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className={styles.dates}>
                <div className={styles.dateRow}>
                  <i className="fa-solid fa-calendar-plus" />
                  <span>Planted: {format(new Date(planting.planted_date), 'MMM d, yyyy')}</span>
                </div>
                {planting.expected_harvest_date && (
                  <div className={styles.dateRow}>
                    <i className="fa-solid fa-calendar-check" />
                    <span>
                      Expected Harvest: {format(new Date(planting.expected_harvest_date), 'MMM d, yyyy')}
                    </span>
                  </div>
                )}
              </div>

              <div className={styles.info}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Zone</span>
                  <Badge variant="info">{planting.zone.toUpperCase()}</Badge>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Water Need</span>
                  <span>{crop.water_need}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Days to Harvest</span>
                  <span>{crop.days_to_harvest_min}–{crop.days_to_harvest_max} days</span>
                </div>
              </div>

              {crop.tips && crop.tips.length > 0 && (
                <div className={styles.tips}>
                  <h4 className={styles.sectionTitle}>Tips</h4>
                  <ul className={styles.tipsList}>
                    {crop.tips.slice(0, 3).map((tip, i) => (
                      <li key={i} className={styles.tip}>
                        <i className="fa-solid fa-lightbulb" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.actions}>
                <Button variant="primary" icon="droplet" size="sm">
                  Water
                </Button>
                {planting.growth_stage === 'harvest_ready' && (
                  <Button variant="success" icon="basket-shopping" size="sm">
                    Harvest
                  </Button>
                )}
                <Button variant="ghost" icon="trash-can" size="sm">
                  Remove
                </Button>
              </div>
            </div>
          ) : (
            <div className={styles.emptyContent}>
              <i className="fa-solid fa-seedling" />
              <p>Empty cell</p>
              <p className={styles.emptySubtext}>
                Zone {selectedCell.row <= 3 ? 'A' : 'B'} • Row {selectedCell.row + 1}, Col{' '}
                {selectedCell.col + 1}
              </p>
              <Button variant="primary" icon="plus">
                Plant Crop
              </Button>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
