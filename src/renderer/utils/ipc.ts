// Electron API bridge for renderer process
// In Electron, uses window.electronAPI (preload bridge)
// In browser/test, uses mock data

const isElectron = typeof window !== 'undefined' && window.electronAPI;

class MockAPI {
  private data: Record<string, unknown> = {};

  async invoke(channel: string, ..._args: unknown[]): Promise<unknown> {
    // Return empty/default values for mock
    const defaults: Record<string, unknown> = {
      'db:crops:getAll': [],
      'db:crops:getById': null,
      'db:plantings:getAll': [],
      'db:plantings:getActive': [],
      'db:plantings:create': {},
      'db:plantings:update': {},
      'db:plantings:delete': undefined,
      'db:watering:log': {},
      'db:watering:getRecent': [],
      'db:harvests:create': {},
      'db:harvests:getAll': [],
      'db:weather:getCurrent': null,
      'db:weather:getForecast': [],
      'db:settings:get': null,
      'db:settings:set': undefined,
      'db:settings:getAll': {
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
      },
      'db:notifications:getUnread': [],
      'db:notifications:getAll': [],
      'db:recipes:getAll': [],
      'db:recipes:getByIngredients': [],
      'db:mealPlans:getWeek': [],
      'db:feedItems:getAll': [],
      'app:getTheme': 'system',
      'app:isFirstLaunch': false,
    };
    return defaults[channel] ?? null;
  }
}

const mockAPI = new MockAPI();

export async function ipcInvoke<T>(channel: string, ...args: unknown[]): Promise<T> {
  if (isElectron) {
    return window.electronAPI.invoke(channel, ...args) as Promise<T>;
  }
  return mockAPI.invoke(channel, ...args) as Promise<T>;
}
