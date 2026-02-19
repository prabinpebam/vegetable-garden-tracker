import Database from 'better-sqlite3';

export function runMigrations(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS crops (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      telugu_name TEXT,
      category TEXT NOT NULL,
      recommended_zone TEXT,
      spacing_cm INTEGER,
      days_to_harvest_min INTEGER,
      days_to_harvest_max INTEGER,
      water_need TEXT,
      best_season_start INTEGER,
      best_season_end INTEGER,
      icon TEXT,
      color TEXT,
      companion_good TEXT,
      companion_bad TEXT,
      tips TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS plantings (
      id TEXT PRIMARY KEY,
      crop_id TEXT NOT NULL REFERENCES crops(id),
      grid_row INTEGER NOT NULL,
      grid_col INTEGER NOT NULL,
      zone TEXT NOT NULL,
      planted_date TEXT NOT NULL,
      expected_harvest_date TEXT,
      actual_harvest_date TEXT,
      growth_stage TEXT DEFAULT 'planted',
      growth_percentage INTEGER DEFAULT 0,
      health_status TEXT DEFAULT 'good',
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_plantings_location ON plantings(grid_row, grid_col);
    CREATE INDEX IF NOT EXISTS idx_plantings_stage ON plantings(growth_stage);

    CREATE TABLE IF NOT EXISTS watering_logs (
      id TEXT PRIMARY KEY,
      zone TEXT,
      planting_id TEXT REFERENCES plantings(id),
      watered_at TEXT NOT NULL,
      method TEXT DEFAULT 'manual',
      notes TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_watering_date ON watering_logs(watered_at);

    CREATE TABLE IF NOT EXISTS harvests (
      id TEXT PRIMARY KEY,
      planting_id TEXT NOT NULL REFERENCES plantings(id),
      crop_id TEXT NOT NULL REFERENCES crops(id),
      harvested_date TEXT NOT NULL,
      quantity REAL,
      unit TEXT,
      quality TEXT DEFAULT 'good',
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_harvests_date ON harvests(harvested_date);

    CREATE TABLE IF NOT EXISTS weather_cache (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL UNIQUE,
      temp_current REAL,
      temp_high REAL,
      temp_low REAL,
      humidity INTEGER,
      condition TEXT,
      icon TEXT,
      wind_speed REAL,
      rain_chance INTEGER,
      uv_index INTEGER,
      description TEXT,
      fetched_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      priority TEXT DEFAULT 'normal',
      related_planting_id TEXT REFERENCES plantings(id),
      is_read INTEGER DEFAULT 0,
      is_dismissed INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      action_type TEXT,
      action_data TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications(is_read, is_dismissed);

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS recipes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      telugu_name TEXT,
      meal_type TEXT NOT NULL,
      cuisine TEXT DEFAULT 'South Indian',
      prep_time_min INTEGER,
      cook_time_min INTEGER,
      servings INTEGER DEFAULT 4,
      ingredients TEXT NOT NULL,
      garden_ingredients TEXT,
      instructions TEXT NOT NULL,
      image TEXT,
      tags TEXT
    );

    CREATE TABLE IF NOT EXISTS meal_plans (
      id TEXT PRIMARY KEY,
      week_start_date TEXT NOT NULL,
      day_of_week INTEGER NOT NULL,
      meal_type TEXT NOT NULL,
      recipe_id TEXT REFERENCES recipes(id),
      notes TEXT,
      UNIQUE(week_start_date, day_of_week, meal_type)
    );

    CREATE TABLE IF NOT EXISTS feed_items (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      url TEXT,
      thumbnail TEXT,
      source TEXT,
      duration_min INTEGER,
      relevant_crops TEXT,
      tags TEXT,
      is_bookmarked INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}
