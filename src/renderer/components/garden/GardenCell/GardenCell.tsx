import React from 'react';
import { motion } from 'framer-motion';
import styles from './GardenCell.module.css';
import { Planting, Crop, Zone, GrowthStage } from '@shared/types';
import { ProgressRing } from '../../ui';

export interface GardenCellProps {
  row: number;
  col: number;
  zone: Zone | 'path';
  planting?: Planting | null;
  crop?: Crop | null;
  isSelected?: boolean;
  onClick: (row: number, col: number) => void;
}

const STAGE_ICONS: Record<GrowthStage, string> = {
  planted: 'fa-seedling',
  sprouting: 'fa-leaf',
  growing: 'fa-leaf',
  flowering: 'fa-sun',
  fruiting: 'fa-apple-whole',
  harvest_ready: 'fa-basket-shopping',
  harvested: 'fa-check',
  removed: 'fa-xmark',
};

export const GardenCell: React.FC<GardenCellProps> = ({
  row,
  col,
  zone,
  planting,
  crop,
  isSelected = false,
  onClick,
}) => {
  if (zone === 'path') {
    return <div className={styles.pathCell} />;
  }

  const hasPlanting = planting && crop;
  const stage = planting?.growth_stage || 'planted';
  const progress = planting?.growth_percentage || 0;

  return (
    <motion.div
      className={[
        styles.cell,
        styles[`zone-${zone}`],
        hasPlanting ? styles[stage] : styles.empty,
        isSelected ? styles.selected : '',
        stage === 'harvest_ready' ? styles.pulseAnimation : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() => onClick(row, col)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      title={hasPlanting ? `${crop!.name} (${crop!.telugu_name})` : `Empty - Zone ${zone.toUpperCase()}`}
    >
      {hasPlanting ? (
        <>
          <i className={`fa-solid ${STAGE_ICONS[stage]} ${styles.icon}`} />
          {progress > 0 && progress < 100 && (
            <div className={styles.progressOverlay}>
              <ProgressRing value={progress} size="sm" color="success" />
            </div>
          )}
          <span className={styles.cropName}>{crop!.icon || crop!.name.charAt(0)}</span>
        </>
      ) : (
        <i className={`fa-solid fa-plus ${styles.emptyIcon}`} />
      )}
    </motion.div>
  );
};
