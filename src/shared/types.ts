// Shared type definitions between main and renderer processes

// ==========================================
// CROP TYPES
// ==========================================
export interface Crop {
  id: string;
  name: string;
  telugu_name: string;
  category: CropCategory;
  recommended_zone: Zone;
  spacing_cm: number;
  days_to_harvest_min: number;
  days_to_harvest_max: number;
  water_need: WaterNeed;
  best_season_start: number;
  best_season_end: number;
  icon: string;
  color: string;
  companion_good: string[];
  companion_bad: string[];
  tips: string[];
}

export type CropCategory = 'leafy' | 'fruiting' | 'root' | 'herb' | 'climber';
export type Zone = 'a' | 'b' | 'c' | 'd' | 'e';
export type WaterNeed = 'low' | 'moderate' | 'high';

// ==========================================
// PLANTING TYPES
// ==========================================
export interface Planting {
  id: string;
  crop_id: string;
  grid_row: number;
  grid_col: number;
  zone: Zone;
  planted_date: string;
  expected_harvest_date: string | null;
  actual_harvest_date: string | null;
  growth_stage: GrowthStage;
  growth_percentage: number;
  health_status: HealthStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export type GrowthStage =
  | 'planted'
  | 'sprouting'
  | 'growing'
  | 'flowering'
  | 'fruiting'
  | 'harvest_ready'
  | 'harvested'
  | 'removed';

export type HealthStatus = 'good' | 'fair' | 'poor' | 'dead';

export interface NewPlanting {
  crop_id: string;
  grid_row: number;
  grid_col: number;
  zone: Zone;
  planted_date: string;
  notes?: string;
}

// ==========================================
// WATERING TYPES
// ==========================================
export interface WateringLog {
  id: string;
  zone: Zone | null;
  planting_id: string | null;
  watered_at: string;
  method: WateringMethod;
  notes: string | null;
}

export type WateringMethod = 'manual' | 'drip' | 'rain';

export interface NewWateringLog {
  zone?: Zone;
  planting_id?: string;
  watered_at: string;
  method?: WateringMethod;
  notes?: string;
}

// ==========================================
// HARVEST TYPES
// ==========================================
export interface Harvest {
  id: string;
  planting_id: string;
  crop_id: string;
  harvested_date: string;
  quantity: number | null;
  unit: HarvestUnit | null;
  quality: HarvestQuality;
  notes: string | null;
  created_at: string;
}

export type HarvestUnit = 'kg' | 'pieces' | 'bunches' | 'grams';
export type HarvestQuality = 'good' | 'average' | 'poor';

export interface NewHarvest {
  planting_id: string;
  crop_id: string;
  harvested_date: string;
  quantity?: number;
  unit?: HarvestUnit;
  quality?: HarvestQuality;
  notes?: string;
}

// ==========================================
// WEATHER TYPES
// ==========================================
export interface WeatherData {
  id: string;
  date: string;
  temp_current: number | null;
  temp_high: number;
  temp_low: number;
  humidity: number;
  condition: string;
  icon: string;
  wind_speed: number;
  rain_chance: number;
  uv_index: number;
  description: string;
}

export interface WeatherForecast {
  date: string;
  temp_high: number;
  temp_low: number;
  condition: string;
  icon: string;
  rain_chance: number;
  description: string;
}

// ==========================================
// NOTIFICATION TYPES
// ==========================================
export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  related_planting_id: string | null;
  is_read: boolean;
  is_dismissed: boolean;
  created_at: string;
  action_type: NotificationAction | null;
  action_data: string | null;
}

export type NotificationType =
  | 'watering_reminder'
  | 'harvest_ready'
  | 'weather_alert'
  | 'planting_suggestion'
  | 'growth_milestone';

export type NotificationPriority = 'low' | 'normal' | 'high' | 'urgent';
export type NotificationAction = 'navigate' | 'water' | 'harvest' | 'plant';

// ==========================================
// RECIPE / MEAL PLAN TYPES
// ==========================================
export interface Recipe {
  id: string;
  name: string;
  telugu_name: string;
  meal_type: MealType;
  cuisine: string;
  prep_time_min: number;
  cook_time_min: number;
  servings: number;
  ingredients: RecipeIngredient[];
  garden_ingredients: string[];
  instructions: string[];
  image: string | null;
  tags: string[];
}

export interface RecipeIngredient {
  name: string;
  quantity: string;
  from_garden: boolean;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MealPlan {
  id: string;
  week_start_date: string;
  day_of_week: number;
  meal_type: MealType;
  recipe_id: string | null;
  notes: string | null;
}

// ==========================================
// FEED TYPES
// ==========================================
export interface FeedItem {
  id: string;
  type: FeedType;
  title: string;
  description: string;
  url: string | null;
  thumbnail: string | null;
  source: string;
  duration_min: number | null;
  relevant_crops: string[];
  tags: string[];
  is_bookmarked: boolean;
}

export type FeedType = 'article' | 'video' | 'tip';

// ==========================================
// SETTINGS TYPES
// ==========================================
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  garden_width: number;
  garden_length: number;
  location: string;
  watering_morning_time: string;
  watering_evening_time: string;
  auto_adjust_weather: boolean;
  notify_watering: boolean;
  notify_harvest: boolean;
  notify_weather: boolean;
  notify_meal_plan: boolean;
  onboarding_completed: boolean;
}

// ==========================================
// GARDEN GRID TYPES
// ==========================================
export interface GardenCell {
  row: number;
  col: number;
  zone: Zone | 'path';
  planting: Planting | null;
}

export interface GardenLayout {
  width: number;
  height: number;
  cells: GardenCell[][];
}

// ==========================================
// IPC CHANNEL TYPES
// ==========================================
export type IpcChannels = {
  'db:crops:getAll': () => Crop[];
  'db:crops:getById': (id: string) => Crop | null;
  'db:plantings:getAll': () => Planting[];
  'db:plantings:getActive': () => Planting[];
  'db:plantings:create': (data: NewPlanting) => Planting;
  'db:plantings:update': (id: string, data: Partial<Planting>) => Planting;
  'db:plantings:delete': (id: string) => void;
  'db:watering:log': (data: NewWateringLog) => WateringLog;
  'db:watering:getRecent': (limit: number) => WateringLog[];
  'db:harvests:create': (data: NewHarvest) => Harvest;
  'db:harvests:getAll': () => Harvest[];
  'db:weather:getCurrent': () => WeatherData | null;
  'db:weather:getForecast': () => WeatherForecast[];
  'db:settings:get': (key: string) => string | null;
  'db:settings:set': (key: string, value: string) => void;
  'db:settings:getAll': () => AppSettings;
  'db:notifications:getUnread': () => AppNotification[];
  'db:notifications:getAll': () => AppNotification[];
  'db:notifications:markRead': (id: string) => void;
  'db:notifications:dismiss': (id: string) => void;
  'db:recipes:getAll': () => Recipe[];
  'db:recipes:getByIngredients': (cropIds: string[]) => Recipe[];
  'db:mealPlans:getWeek': (weekStart: string) => MealPlan[];
  'db:mealPlans:save': (plans: MealPlan[]) => void;
  'db:feedItems:getAll': (filter?: string) => FeedItem[];
  'db:feedItems:toggleBookmark': (id: string) => void;
  'app:getTheme': () => string;
  'app:setTheme': (theme: string) => void;
  'app:isFirstLaunch': () => boolean;
  'app:completeOnboarding': () => void;
};
