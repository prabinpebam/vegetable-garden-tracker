# Updated Specs — Post Revision 1

## Addresses: R-1 Data Model, R-2 Seed Data, R-3 States, R-4 Notifications, R-5 Templates, R-6 E2E Tests

---

## Data Model (SQLite Schema)

### Table: `crops`
```sql
CREATE TABLE crops (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  telugu_name TEXT,
  category TEXT NOT NULL, -- 'leafy', 'fruiting', 'root', 'herb', 'climber'
  recommended_zone TEXT, -- 'a', 'b', 'c', 'd', 'e'
  spacing_cm INTEGER,
  days_to_harvest_min INTEGER,
  days_to_harvest_max INTEGER,
  water_need TEXT, -- 'low', 'moderate', 'high'
  best_season_start INTEGER, -- month number 1-12
  best_season_end INTEGER,
  icon TEXT, -- emoji or icon identifier
  color TEXT, -- hex color for UI
  companion_good TEXT, -- JSON array of crop IDs
  companion_bad TEXT, -- JSON array of crop IDs
  tips TEXT, -- JSON array of tip strings
  created_at TEXT DEFAULT (datetime('now'))
);
```

### Table: `plantings`
```sql
CREATE TABLE plantings (
  id TEXT PRIMARY KEY,
  crop_id TEXT NOT NULL REFERENCES crops(id),
  grid_row INTEGER NOT NULL,
  grid_col INTEGER NOT NULL,
  zone TEXT NOT NULL,
  planted_date TEXT NOT NULL,
  expected_harvest_date TEXT,
  actual_harvest_date TEXT,
  growth_stage TEXT DEFAULT 'planted', -- planted, sprouting, growing, flowering, fruiting, harvest_ready, harvested, removed
  growth_percentage INTEGER DEFAULT 0,
  health_status TEXT DEFAULT 'good', -- good, fair, poor, dead
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  UNIQUE(grid_row, grid_col, actual_harvest_date)
);
CREATE INDEX idx_plantings_location ON plantings(grid_row, grid_col);
CREATE INDEX idx_plantings_stage ON plantings(growth_stage);
```

### Table: `watering_logs`
```sql
CREATE TABLE watering_logs (
  id TEXT PRIMARY KEY,
  zone TEXT, -- null means all zones
  planting_id TEXT REFERENCES plantings(id),
  watered_at TEXT NOT NULL,
  method TEXT DEFAULT 'manual', -- manual, drip, rain
  notes TEXT
);
CREATE INDEX idx_watering_date ON watering_logs(watered_at);
```

### Table: `harvests`
```sql
CREATE TABLE harvests (
  id TEXT PRIMARY KEY,
  planting_id TEXT NOT NULL REFERENCES plantings(id),
  crop_id TEXT NOT NULL REFERENCES crops(id),
  harvested_date TEXT NOT NULL,
  quantity REAL,
  unit TEXT, -- 'kg', 'pieces', 'bunches', 'grams'
  quality TEXT DEFAULT 'good', -- good, average, poor
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX idx_harvests_date ON harvests(harvested_date);
```

### Table: `weather_cache`
```sql
CREATE TABLE weather_cache (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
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
  fetched_at TEXT DEFAULT (datetime('now')),
  UNIQUE(date)
);
```

### Table: `notifications`
```sql
CREATE TABLE notifications (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL, -- watering_reminder, harvest_ready, weather_alert, planting_suggestion, growth_milestone
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  priority TEXT DEFAULT 'normal', -- low, normal, high, urgent
  related_planting_id TEXT REFERENCES plantings(id),
  is_read INTEGER DEFAULT 0,
  is_dismissed INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  action_type TEXT, -- navigate, water, harvest, plant
  action_data TEXT -- JSON with route/params
);
CREATE INDEX idx_notifications_unread ON notifications(is_read, is_dismissed);
```

### Table: `settings`
```sql
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT DEFAULT (datetime('now'))
);
```

### Table: `recipes`
```sql
CREATE TABLE recipes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  telugu_name TEXT,
  meal_type TEXT NOT NULL, -- breakfast, lunch, dinner, snack
  cuisine TEXT DEFAULT 'South Indian',
  prep_time_min INTEGER,
  cook_time_min INTEGER,
  servings INTEGER DEFAULT 4,
  ingredients TEXT NOT NULL, -- JSON array
  garden_ingredients TEXT, -- JSON array of crop IDs
  instructions TEXT NOT NULL, -- JSON array of steps
  image TEXT,
  tags TEXT -- JSON array
);
```

### Table: `meal_plans`
```sql
CREATE TABLE meal_plans (
  id TEXT PRIMARY KEY,
  week_start_date TEXT NOT NULL,
  day_of_week INTEGER NOT NULL, -- 0=Mon, 6=Sun
  meal_type TEXT NOT NULL, -- breakfast, lunch, dinner
  recipe_id TEXT REFERENCES recipes(id),
  notes TEXT,
  UNIQUE(week_start_date, day_of_week, meal_type)
);
```

### Table: `feed_items`
```sql
CREATE TABLE feed_items (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL, -- article, video, tip
  title TEXT NOT NULL,
  description TEXT,
  url TEXT,
  thumbnail TEXT,
  source TEXT,
  duration_min INTEGER,
  relevant_crops TEXT, -- JSON array of crop IDs
  tags TEXT, -- JSON array
  is_bookmarked INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);
```

---

## Component Empty/Loading/Error States

### Loading States (Skeleton Screens)
All pages show skeleton placeholders matching their layout shape:
- Rectangular blocks with `--color-surface-hover` background
- Subtle pulse animation (opacity 0.6 → 1.0, 1.5s cycle)
- Match exact card/section dimensions

### Empty States
| Page | Illustration Concept | Message | CTA |
|------|---------------------|---------|-----|
| Dashboard (no crops) | Gardener with empty plot | "Your garden awaits! Let's plant something." | "Plant First Crop" |
| Garden Map (empty) | Grid with seed packet | "Tap any cell to start planting" | — (interactive hint) |
| Crop Planner (empty) | Calendar with sprout | "No plans yet. Let's plan your season!" | "Create Plan" |
| Meal Planner (no harvest) | Kitchen with veggies | "Harvest some crops to unlock meal ideas" | "View Garden" |
| CCTV (no feed) | Camera icon | "Camera feed not configured" | "Set Up Camera" |

### Error States
- Network error: "Couldn't reach weather service. Showing cached data."
- Database error: "Something went wrong. Try restarting the app."
- All errors show: icon + message + retry button

---

## Notification System Architecture

### Trigger Rules
| Notification Type | Trigger Condition | Priority | Frequency |
|-------------------|-------------------|----------|-----------|
| Watering Reminder | 24hrs since last watering (summer) or 48hrs (winter) | Normal | Max 2/day |
| Harvest Ready | Crop growth_percentage >= 100 | High | Once per crop |
| Weather Alert | Extreme temp, heavy rain, storm | Urgent | Per event |
| Planting Suggestion | Empty cells + favorable season match | Low | Max 1/week |
| Growth Milestone | Crop reaches new stage | Low | Per transition |

### Display Rules
- Max 3 toasts visible simultaneously
- Toasts auto-dismiss: Low 3s, Normal 5s, High 8s, Urgent manual-only
- Bell badge shows unread count (max "9+")
- Notification center: scrollable list, grouped by date
- "Mark all read" action available

---

## Onboarding Templates

### Template 1: Quick Start (Year-round basics)
- Zone A: 2 cells Bottle Gourd, 2 cells Ridge Gourd
- Zone B: 3 cells Tomato, 2 cells Brinjal, 2 cells Okra
- Zone C: 4 cells Amaranth (Totakura), 3 cells Coriander
- Zone D: 3 cells Radish
- Zone E: Curry Leaves (perennial border)

### Template 2: Winter Garden (Oct-Feb)
- Zone A: (empty — gourds off-season)
- Zone B: 4 cells Tomato, 3 cells Chili
- Zone C: 3 Spinach, 3 Fenugreek, 3 Coriander
- Zone D: 3 Radish, 2 Carrot, 2 Onion
- Zone E: Curry Leaves, Mint

### Template 3: Monsoon Garden (Jun-Oct)
- Zone A: 2 Bottle Gourd, 2 Ridge Gourd, 2 Snake Gourd
- Zone B: 3 Okra, 3 Cluster Beans, 2 Chili
- Zone C: 4 Gongura, 3 Amaranth
- Zone D: (minimal — waterlogging risk)
- Zone E: Lemongrass, Tulsi

---

## E2E Test Scenarios (Playwright on Electron)

### E2E-1: First Launch & Onboarding
```
1. Launch app
2. Verify welcome screen appears
3. Complete garden setup wizard (dimensions, location)
4. Select "Quick Start" template
5. Verify dashboard shows with planted crops
6. Verify garden map has cells with crop icons
```

### E2E-2: Navigation
```
1. Launch app (post-onboarding)
2. Click each sidebar nav item
3. Verify correct page renders with title
4. Verify sidebar active indicator moves
```

### E2E-3: Plant a Crop
```
1. Navigate to Garden Map
2. Click empty cell
3. Verify plant dialog opens
4. Select "Tomato" from crop list
5. Click "Plant" button
6. Verify cell now shows planted state
7. Verify toast notification appears
```

### E2E-4: View Crop Details
```
1. Navigate to Garden Map
2. Click planted cell
3. Verify detail panel slides in
4. Verify crop name, growth stage, dates displayed
5. Click close or click away
6. Verify panel closes
```

### E2E-5: Log Watering
```
1. Navigate to Dashboard or Garden Map
2. Click "Water" action
3. Log watering for a zone
4. Verify watering logged (timestamp updated)
5. Verify toast confirmation
```

### E2E-6: Harvest a Crop
```
1. Navigate to Garden Map
2. Find harvest-ready cell (may need to seed data for test)
3. Click cell, click "Harvest"
4. Fill in harvest details (quantity)
5. Confirm harvest
6. Verify cell state changes to harvested
7. Verify harvest recorded
```

### E2E-7: Theme Toggle
```
1. Note current theme (light/dark)
2. Click theme toggle
3. Verify data-theme attribute changes
4. Verify background color changes
5. Toggle back
6. Verify reverts
```

### E2E-8: Weather Page
```
1. Navigate to Weather page
2. Verify current conditions display
3. Verify 3-day forecast renders
4. Verify garden alerts section exists
```

### E2E-9: Settings Persistence
```
1. Navigate to Settings
2. Change a setting (e.g., theme preference)
3. Close and relaunch app
4. Navigate to Settings
5. Verify setting persisted
```

### E2E-10: Full Flow
```
1. Launch app
2. Navigate to Garden Map
3. Plant a crop
4. Navigate to Dashboard
5. Verify new crop appears in overview
6. Navigate to Crop Planner
7. Verify planned harvest date on calendar
8. Navigate to Weather
9. Verify weather data loads
10. Navigate back to Garden Map
11. Verify crop still shows as planted
```
