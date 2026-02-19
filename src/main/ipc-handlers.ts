import { ipcMain } from 'electron';
import Database from 'better-sqlite3';
import { v4 as uuidv4 } from 'uuid';
import { addDays, format } from 'date-fns';

export function registerIpcHandlers(db: Database.Database): void {
  // ==========================================
  // CROPS
  // ==========================================
  ipcMain.handle('db:crops:getAll', () => {
    const crops = db.prepare('SELECT * FROM crops').all();
    return crops.map(parseCropJson);
  });

  ipcMain.handle('db:crops:getById', (_event, id: string) => {
    const crop = db.prepare('SELECT * FROM crops WHERE id = ?').get(id);
    return crop ? parseCropJson(crop) : null;
  });

  // ==========================================
  // PLANTINGS
  // ==========================================
  ipcMain.handle('db:plantings:getAll', () => {
    return db.prepare('SELECT * FROM plantings ORDER BY planted_date DESC').all();
  });

  ipcMain.handle('db:plantings:getActive', () => {
    return db.prepare(
      "SELECT * FROM plantings WHERE growth_stage NOT IN ('harvested', 'removed') ORDER BY planted_date DESC"
    ).all();
  });

  ipcMain.handle('db:plantings:create', (_event, data) => {
    const id = uuidv4();
    const crop = db.prepare('SELECT * FROM crops WHERE id = ?').get(data.crop_id) as Record<string, unknown>;
    const avgDays = crop
      ? Math.round(((crop.days_to_harvest_min as number) + (crop.days_to_harvest_max as number)) / 2)
      : 60;
    const expectedHarvest = format(addDays(new Date(data.planted_date), avgDays), 'yyyy-MM-dd');

    db.prepare(`
      INSERT INTO plantings (id, crop_id, grid_row, grid_col, zone, planted_date, expected_harvest_date, growth_stage, growth_percentage, health_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'planted', 0, 'good')
    `).run(id, data.crop_id, data.grid_row, data.grid_col, data.zone, data.planted_date, expectedHarvest);

    return db.prepare('SELECT * FROM plantings WHERE id = ?').get(id);
  });

  ipcMain.handle('db:plantings:update', (_event, id: string, data: Record<string, unknown>) => {
    const fields = Object.keys(data).map(k => `${k} = ?`).join(', ');
    const values = Object.values(data);
    db.prepare(`UPDATE plantings SET ${fields}, updated_at = datetime('now') WHERE id = ?`).run(...values, id);
    return db.prepare('SELECT * FROM plantings WHERE id = ?').get(id);
  });

  ipcMain.handle('db:plantings:delete', (_event, id: string) => {
    db.prepare('DELETE FROM plantings WHERE id = ?').run(id);
  });

  // ==========================================
  // WATERING
  // ==========================================
  ipcMain.handle('db:watering:log', (_event, data) => {
    const id = uuidv4();
    db.prepare(`
      INSERT INTO watering_logs (id, zone, planting_id, watered_at, method, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, data.zone || null, data.planting_id || null, data.watered_at, data.method || 'manual', data.notes || null);
    return db.prepare('SELECT * FROM watering_logs WHERE id = ?').get(id);
  });

  ipcMain.handle('db:watering:getRecent', (_event, limit: number = 20) => {
    return db.prepare('SELECT * FROM watering_logs ORDER BY watered_at DESC LIMIT ?').all(limit);
  });

  // ==========================================
  // HARVESTS
  // ==========================================
  ipcMain.handle('db:harvests:create', (_event, data) => {
    const id = uuidv4();
    db.prepare(`
      INSERT INTO harvests (id, planting_id, crop_id, harvested_date, quantity, unit, quality, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, data.planting_id, data.crop_id, data.harvested_date, data.quantity || null, data.unit || null, data.quality || 'good', data.notes || null);

    // Update planting state
    db.prepare(`
      UPDATE plantings SET growth_stage = 'harvested', actual_harvest_date = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(data.harvested_date, data.planting_id);

    return db.prepare('SELECT * FROM harvests WHERE id = ?').get(id);
  });

  ipcMain.handle('db:harvests:getAll', () => {
    return db.prepare('SELECT * FROM harvests ORDER BY harvested_date DESC').all();
  });

  // ==========================================
  // WEATHER
  // ==========================================
  ipcMain.handle('db:weather:getCurrent', () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return db.prepare('SELECT * FROM weather_cache WHERE date = ?').get(today) || null;
  });

  ipcMain.handle('db:weather:getForecast', () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return db.prepare('SELECT * FROM weather_cache WHERE date >= ? ORDER BY date ASC LIMIT 3').all(today);
  });

  // ==========================================
  // SETTINGS
  // ==========================================
  ipcMain.handle('db:settings:get', (_event, key: string) => {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as { value: string } | undefined;
    return row?.value || null;
  });

  ipcMain.handle('db:settings:set', (_event, key: string, value: string) => {
    db.prepare('INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, datetime(\'now\'))').run(key, value);
  });

  ipcMain.handle('db:settings:getAll', () => {
    const rows = db.prepare('SELECT key, value FROM settings').all() as Array<{key: string; value: string}>;
    const settings: Record<string, string> = {};
    for (const row of rows) {
      settings[row.key] = row.value;
    }
    return {
      theme: settings.theme || 'system',
      garden_width: parseInt(settings.garden_width || '15'),
      garden_length: parseInt(settings.garden_length || '20'),
      location: settings.location || 'Hyderabad, India',
      watering_morning_time: settings.watering_morning_time || '06:00',
      watering_evening_time: settings.watering_evening_time || '18:00',
      auto_adjust_weather: settings.auto_adjust_weather === 'true',
      notify_watering: settings.notify_watering === 'true',
      notify_harvest: settings.notify_harvest === 'true',
      notify_weather: settings.notify_weather === 'true',
      notify_meal_plan: settings.notify_meal_plan === 'true',
      onboarding_completed: settings.onboarding_completed === 'true',
    };
  });

  // ==========================================
  // NOTIFICATIONS
  // ==========================================
  ipcMain.handle('db:notifications:getUnread', () => {
    return db.prepare('SELECT * FROM notifications WHERE is_read = 0 AND is_dismissed = 0 ORDER BY created_at DESC').all();
  });

  ipcMain.handle('db:notifications:getAll', () => {
    return db.prepare('SELECT * FROM notifications ORDER BY created_at DESC LIMIT 50').all();
  });

  ipcMain.handle('db:notifications:markRead', (_event, id: string) => {
    db.prepare('UPDATE notifications SET is_read = 1 WHERE id = ?').run(id);
  });

  ipcMain.handle('db:notifications:dismiss', (_event, id: string) => {
    db.prepare('UPDATE notifications SET is_dismissed = 1 WHERE id = ?').run(id);
  });

  // ==========================================
  // RECIPES
  // ==========================================
  ipcMain.handle('db:recipes:getAll', () => {
    const recipes = db.prepare('SELECT * FROM recipes').all();
    return recipes.map(parseRecipeJson);
  });

  ipcMain.handle('db:recipes:getByIngredients', (_event, cropIds: string[]) => {
    const recipes = db.prepare('SELECT * FROM recipes').all().map(parseRecipeJson);
    return recipes.filter((r: Record<string, unknown>) => {
      const gardenIngredients = r.garden_ingredients as string[];
      return gardenIngredients.some((gi: string) => cropIds.includes(gi));
    });
  });

  // ==========================================
  // MEAL PLANS
  // ==========================================
  ipcMain.handle('db:mealPlans:getWeek', (_event, weekStart: string) => {
    return db.prepare('SELECT * FROM meal_plans WHERE week_start_date = ?').all(weekStart);
  });

  ipcMain.handle('db:mealPlans:save', (_event, plans: Array<Record<string, unknown>>) => {
    const insert = db.prepare(`
      INSERT OR REPLACE INTO meal_plans (id, week_start_date, day_of_week, meal_type, recipe_id, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const saveAll = db.transaction(() => {
      for (const plan of plans) {
        insert.run(
          (plan.id as string) || uuidv4(),
          plan.week_start_date,
          plan.day_of_week,
          plan.meal_type,
          plan.recipe_id || null,
          plan.notes || null
        );
      }
    });
    saveAll();
  });

  // ==========================================
  // FEED ITEMS
  // ==========================================
  ipcMain.handle('db:feedItems:getAll', (_event, filter?: string) => {
    let query = 'SELECT * FROM feed_items';
    if (filter && filter !== 'all') {
      query += ` WHERE type = '${filter}'`;
    }
    query += ' ORDER BY created_at DESC';
    const items = db.prepare(query).all();
    return items.map(parseFeedJson);
  });

  ipcMain.handle('db:feedItems:toggleBookmark', (_event, id: string) => {
    db.prepare('UPDATE feed_items SET is_bookmarked = CASE WHEN is_bookmarked = 0 THEN 1 ELSE 0 END WHERE id = ?').run(id);
  });

  // ==========================================
  // APP
  // ==========================================
  ipcMain.handle('app:getTheme', () => {
    const row = db.prepare("SELECT value FROM settings WHERE key = 'theme'").get() as { value: string } | undefined;
    return row?.value || 'system';
  });

  ipcMain.handle('app:setTheme', (_event, theme: string) => {
    db.prepare("INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES ('theme', ?, datetime('now'))").run(theme);
  });

  ipcMain.handle('app:isFirstLaunch', () => {
    const row = db.prepare("SELECT value FROM settings WHERE key = 'onboarding_completed'").get() as { value: string } | undefined;
    return row?.value !== 'true';
  });

  ipcMain.handle('app:completeOnboarding', () => {
    db.prepare("INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES ('onboarding_completed', 'true', datetime('now'))").run();
  });
}

// JSON parsers for database rows
function parseCropJson(row: unknown): Record<string, unknown> {
  const r = row as Record<string, unknown>;
  return {
    ...r,
    companion_good: JSON.parse((r.companion_good as string) || '[]'),
    companion_bad: JSON.parse((r.companion_bad as string) || '[]'),
    tips: JSON.parse((r.tips as string) || '[]'),
  };
}

function parseRecipeJson(row: unknown): Record<string, unknown> {
  const r = row as Record<string, unknown>;
  return {
    ...r,
    ingredients: JSON.parse((r.ingredients as string) || '[]'),
    garden_ingredients: JSON.parse((r.garden_ingredients as string) || '[]'),
    instructions: JSON.parse((r.instructions as string) || '[]'),
    tags: JSON.parse((r.tags as string) || '[]'),
  };
}

function parseFeedJson(row: unknown): Record<string, unknown> {
  const r = row as Record<string, unknown>;
  return {
    ...r,
    relevant_crops: JSON.parse((r.relevant_crops as string) || '[]'),
    tags: JSON.parse((r.tags as string) || '[]'),
  };
}
