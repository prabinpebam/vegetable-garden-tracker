import { contextBridge, ipcRenderer } from 'electron';

const electronAPI = {
  invoke: (channel: string, ...args: unknown[]): Promise<unknown> => {
    const validChannels = [
      'db:crops:getAll',
      'db:crops:getById',
      'db:plantings:getAll',
      'db:plantings:getActive',
      'db:plantings:create',
      'db:plantings:update',
      'db:plantings:delete',
      'db:watering:log',
      'db:watering:getRecent',
      'db:harvests:create',
      'db:harvests:getAll',
      'db:weather:getCurrent',
      'db:weather:getForecast',
      'db:settings:get',
      'db:settings:set',
      'db:settings:getAll',
      'db:notifications:getUnread',
      'db:notifications:getAll',
      'db:notifications:markRead',
      'db:notifications:dismiss',
      'db:recipes:getAll',
      'db:recipes:getByIngredients',
      'db:mealPlans:getWeek',
      'db:mealPlans:save',
      'db:feedItems:getAll',
      'db:feedItems:toggleBookmark',
      'app:getTheme',
      'app:setTheme',
      'app:isFirstLaunch',
      'app:completeOnboarding',
      'window:minimize',
      'window:maximize',
      'window:close',
      'window:isMaximized',
    ];
    if (validChannels.includes(channel)) {
      return ipcRenderer.invoke(channel, ...args);
    }
    return Promise.reject(new Error(`Invalid IPC channel: ${channel}`));
  },
  onMaximizeChange: (callback: (isMaximized: boolean) => void) => {
    ipcRenderer.on('window:maximized', () => callback(true));
    ipcRenderer.on('window:unmaximized', () => callback(false));
  },
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
