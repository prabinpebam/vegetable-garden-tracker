import React, { useEffect } from 'react';
import styles from './GardenMap.module.css';
import { GardenGrid, CropDetailPanel } from '../../components/garden';
import { useGardenStore } from '../../stores/gardenStore';

export const GardenMap: React.FC = () => {
  const { loadCrops, loadPlantings, selectedCell } = useGardenStore();

  useEffect(() => {
    loadCrops();
    loadPlantings();
  }, []);

  return (
    <div className={styles.gardenPage}>
      <div className={styles.gridArea}>
        <GardenGrid />
      </div>
      {selectedCell && (
        <div className={styles.detailPanel}>
          <CropDetailPanel />
        </div>
      )}
    </div>
  );
};
