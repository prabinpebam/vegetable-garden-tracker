import React, { useMemo } from 'react';
import styles from './GardenGrid.module.css';
import { GardenCell } from '../GardenCell';
import { useGardenStore } from '../../../stores/gardenStore';
import { Zone } from '@shared/types';

// Garden layout: 15 cols × 20 rows
// Zone A: Trellis/Climbers (rows 0-3, cols 0-14)
// Zone B: Fruiting (rows 4-9, cols 0-6)
// Zone C: Leafy (rows 4-9, cols 8-14)
// Zone D: Root (rows 11-16, cols 0-6)
// Zone E: Perennials (rows 11-16, cols 8-14)
// Paths: row 10, col 7

const GARDEN_ROWS = 20;
const GARDEN_COLS = 15;

function getZone(row: number, col: number): Zone | 'path' {
  // Horizontal path
  if (row === 10) return 'path';
  // Vertical path
  if (col === 7 && row >= 4) return 'path';

  // Zone A: Trellis
  if (row >= 0 && row <= 3) return 'a';
  // Zone B: Fruiting
  if (row >= 4 && row <= 9 && col >= 0 && col <= 6) return 'b';
  // Zone C: Leafy
  if (row >= 4 && row <= 9 && col >= 8 && col <= 14) return 'c';
  // Zone D: Root
  if (row >= 11 && row <= 16 && col >= 0 && col <= 6) return 'd';
  // Zone E: Perennials
  if (row >= 11 && row <= 16 && col >= 8 && col <= 14) return 'e';
  // Bottom rows - path/border
  if (row >= 17) return 'path';

  return 'path';
}

export const GardenGrid: React.FC = () => {
  const { plantings, crops, selectedCell, selectCell, getPlantingAtCell, getCropById } =
    useGardenStore();

  const grid = useMemo(() => {
    const rows = [];
    for (let r = 0; r < GARDEN_ROWS; r++) {
      const cols = [];
      for (let c = 0; c < GARDEN_COLS; c++) {
        const zone = getZone(r, c);
        const planting = getPlantingAtCell(r, c);
        const crop = planting ? getCropById(planting.crop_id) : null;
        cols.push({ row: r, col: c, zone, planting, crop });
      }
      rows.push(cols);
    }
    return rows;
  }, [plantings, crops, getPlantingAtCell, getCropById]);

  return (
    <div className={styles.gridContainer}>
      <div className={styles.zoneLabels}>
        <span className={`${styles.zoneLabel} ${styles.zoneA}`}>A: Trellis / Climbers</span>
        <span className={`${styles.zoneLabel} ${styles.zoneB}`}>B: Fruiting</span>
        <span className={`${styles.zoneLabel} ${styles.zoneC}`}>C: Leafy</span>
        <span className={`${styles.zoneLabel} ${styles.zoneD}`}>D: Root</span>
        <span className={`${styles.zoneLabel} ${styles.zoneE}`}>E: Perennials</span>
      </div>
      <div className={styles.grid} role="grid" aria-label="Garden grid">
        {grid.map((row, ri) => (
          <div key={ri} className={styles.row} role="row">
            {row.map((cell) => (
              <GardenCell
                key={`${cell.row}-${cell.col}`}
                row={cell.row}
                col={cell.col}
                zone={cell.zone}
                planting={cell.planting}
                crop={cell.crop}
                isSelected={
                  selectedCell?.row === cell.row && selectedCell?.col === cell.col
                }
                onClick={selectCell}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
