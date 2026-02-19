import { create } from 'zustand';
import { Crop, Planting, NewPlanting, GrowthStage } from '@shared/types';
import { ipcInvoke } from '../utils/ipc';

interface GardenStore {
  crops: Crop[];
  plantings: Planting[];
  selectedCell: { row: number; col: number } | null;
  isLoading: boolean;

  loadCrops: () => Promise<void>;
  loadPlantings: () => Promise<void>;
  plantCrop: (data: NewPlanting) => Promise<Planting>;
  updatePlanting: (id: string, data: Partial<Planting>) => Promise<void>;
  removePlanting: (id: string) => Promise<void>;
  selectCell: (row: number, col: number) => void;
  clearSelection: () => void;
  getPlantingAtCell: (row: number, col: number) => Planting | undefined;
  getCropById: (id: string) => Crop | undefined;
}

export const useGardenStore = create<GardenStore>((set, get) => ({
  crops: [],
  plantings: [],
  selectedCell: null,
  isLoading: false,

  loadCrops: async () => {
    const crops = await ipcInvoke<Crop[]>('db:crops:getAll');
    set({ crops });
  },

  loadPlantings: async () => {
    set({ isLoading: true });
    const plantings = await ipcInvoke<Planting[]>('db:plantings:getActive');
    set({ plantings, isLoading: false });
  },

  plantCrop: async (data: NewPlanting) => {
    const planting = await ipcInvoke<Planting>('db:plantings:create', data);
    set((state) => ({ plantings: [...state.plantings, planting] }));
    return planting;
  },

  updatePlanting: async (id: string, data: Partial<Planting>) => {
    const updated = await ipcInvoke<Planting>('db:plantings:update', id, data);
    set((state) => ({
      plantings: state.plantings.map((p) => (p.id === id ? updated : p)),
    }));
  },

  removePlanting: async (id: string) => {
    await ipcInvoke<void>('db:plantings:delete', id);
    set((state) => ({
      plantings: state.plantings.filter((p) => p.id !== id),
    }));
  },

  selectCell: (row, col) => set({ selectedCell: { row, col } }),
  clearSelection: () => set({ selectedCell: null }),

  getPlantingAtCell: (row, col) => {
    return get().plantings.find(
      (p) => p.grid_row === row && p.grid_col === col && p.growth_stage !== 'harvested' && p.growth_stage !== 'removed'
    );
  },

  getCropById: (id) => {
    return get().crops.find((c) => c.id === id);
  },
}));
