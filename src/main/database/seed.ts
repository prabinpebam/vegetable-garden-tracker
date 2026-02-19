import Database from 'better-sqlite3';

export function seedData(db: Database.Database): void {
  // Only seed if crops table is empty
  const count = db.prepare('SELECT COUNT(*) as count FROM crops').get() as { count: number };
  if (count.count > 0) return;

  const insertCrop = db.prepare(`
    INSERT INTO crops (id, name, telugu_name, category, recommended_zone, spacing_cm,
      days_to_harvest_min, days_to_harvest_max, water_need, best_season_start,
      best_season_end, icon, color, companion_good, companion_bad, tips)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const crops = [
    ['spinach', 'Spinach (Palak)', 'పాలకూర', 'leafy', 'c', 15, 30, 45, 'moderate', 10, 3, '🥬', '#4CAF50', '["tomato","brinjal","radish"]', '[]', '["Sow seeds 1cm deep in rows","Harvest outer leaves first for continuous growth","Prefers partial shade in hot weather"]'],
    ['amaranth', 'Amaranth', 'తోటకూర', 'leafy', 'c', 15, 25, 35, 'moderate', 1, 12, '🌿', '#66BB6A', '["okra","radish"]', '[]', '["Very easy to grow year-round","Cut and come again harvesting","Rich in iron and calcium"]'],
    ['fenugreek', 'Fenugreek', 'మేంతికూర', 'leafy', 'c', 10, 20, 30, 'moderate', 10, 2, '🌱', '#81C784', '["spinach","coriander"]', '[]', '["Soak seeds overnight before sowing","Harvest before flowering for tender leaves","Great nitrogen fixer for soil"]'],
    ['gongura', 'Sorrel Leaves', 'గోంగూర', 'leafy', 'c', 30, 45, 60, 'low', 6, 11, '🍃', '#558B2F', '["amaranth","chili"]', '[]', '["Telangana signature leaf vegetable","Makes excellent pickle and dal","Drought tolerant once established"]'],
    ['coriander', 'Coriander', 'కొత్తిమీర', 'herb', 'c', 10, 30, 40, 'moderate', 10, 2, '🌿', '#43A047', '["spinach","fenugreek","tomato"]', '[]', '["Crush seeds slightly before sowing for better germination","Bolts quickly in hot weather","Succession sow every 2-3 weeks"]'],
    ['curry_leaves', 'Curry Leaves', 'కరివేపాకు', 'herb', 'e', 60, 365, 365, 'low', 1, 12, '🌳', '#2E7D32', '[]', '[]', '["Perennial — plant once, harvest for years","Prune regularly for bushy growth","Essential in South Indian cooking"]'],
    ['tomato', 'Tomato', 'టమాటో', 'fruiting', 'b', 45, 60, 85, 'moderate', 10, 2, '🍅', '#F44336', '["coriander","spinach","carrot"]', '["brinjal"]', '["Stake or cage plants for support","Prune suckers for larger fruits","Water at base, avoid wetting leaves"]'],
    ['brinjal', 'Brinjal (Eggplant)', 'వంకాయ', 'fruiting', 'b', 45, 60, 80, 'moderate', 1, 12, '🍆', '#7B1FA2', '["spinach","fenugreek"]', '["tomato"]', '["Hyderabad is famous for brinjal curry","Pick when skin is glossy — dull means overripe","Attracts flea beetles — use neem spray"]'],
    ['okra', 'Okra (Lady Finger)', 'బెండకాయ', 'fruiting', 'b', 30, 45, 65, 'moderate', 3, 9, '🫛', '#689F38', '["amaranth","radish"]', '[]', '["Soak seeds overnight for faster germination","Harvest when 3-4 inches long","Pick every 2 days to keep plant producing"]'],
    ['chili', 'Green Chili', 'మిరపకాయ', 'fruiting', 'b', 30, 60, 90, 'moderate', 6, 11, '🌶️', '#D32F2F', '["tomato","carrot","onion"]', '[]', '["Guntur and Bydagi varieties popular locally","Pinch first flowers for bushier plant","Green or red — both delicious"]'],
    ['bottle_gourd', 'Bottle Gourd', 'సొరకాయ', 'climber', 'a', 90, 55, 75, 'high', 6, 10, '🫒', '#8BC34A', '["radish"]', '[]', '["Needs strong trellis support","Train vines along trellis for vertical growing","Hand pollinate if needed — male flowers open first"]'],
    ['ridge_gourd', 'Ridge Gourd', 'బీరకాయ', 'climber', 'a', 90, 50, 65, 'moderate', 6, 10, '🥒', '#7CB342', '["radish"]', '[]', '["Excellent for trellis growing","Harvest young for tender eating","Mature ones can be used as natural sponge"]'],
    ['snake_gourd', 'Snake Gourd', 'పొట్లకాయ', 'climber', 'a', 90, 50, 70, 'high', 6, 9, '🐍', '#9CCC65', '[]', '[]', '["Tie a small weight to hang straight","Best on overhead trellis/pandal","White flowers bloom at night"]'],
    ['bitter_gourd', 'Bitter Gourd', 'కాకరకాయ', 'climber', 'a', 60, 55, 70, 'moderate', 3, 9, '🥒', '#AED581', '[]', '[]', '["Soak seeds 24hrs before sowing","Harvest green and firm, before yellowing","Very healthy — controls blood sugar"]'],
    ['cluster_beans', 'Cluster Beans', 'గోరుచిక్కుడు', 'fruiting', 'b', 20, 45, 60, 'low', 6, 10, '🫘', '#C0CA33', '[]', '[]', '["Very drought tolerant","Pick regularly to extend harvest","Popular in South Indian stir-fries"]'],
    ['radish', 'Radish', 'ముల్లంగి', 'root', 'd', 10, 25, 40, 'moderate', 10, 2, '🔴', '#E91E63', '["spinach","carrot"]', '[]', '["Fastest root vegetable to harvest","Sow directly — does not transplant well","Thin seedlings to 3 inches apart"]'],
    ['carrot', 'Carrot', 'క్యారెట్', 'root', 'd', 8, 60, 80, 'moderate', 10, 1, '🥕', '#FF9800', '["tomato","chili","radish"]', '[]', '["Deep loose soil essential — no stones","Thin seedlings early for good root development","Desi/red varieties do well in Hyderabad"]'],
    ['onion', 'Onion', 'ఉల్లిపాయ', 'root', 'd', 10, 90, 120, 'moderate', 10, 12, '🧅', '#FFA726', '["carrot","chili"]', '[]', '["Start from sets for faster harvest","Reduce watering as tops yellow","Cure in shade for 2 weeks before storage"]'],
    ['garlic', 'Garlic', 'వెల్లుల్లి', 'root', 'd', 10, 120, 150, 'low', 10, 11, '🧄', '#FFB74D', '["carrot","tomato"]', '[]', '["Plant individual cloves pointed end up","Stop watering 2 weeks before harvest","Harvest when lower leaves brown"]'],
    ['mint', 'Mint', 'పుదీనా', 'herb', 'e', 15, 30, 30, 'moderate', 1, 12, '🌿', '#26A69A', '[]', '[]', '["Grows aggressively — consider containers","Cut regularly to prevent flowering","Fresh mint chutney is a classic pairing"]'],
    ['tulsi', 'Holy Basil (Tulsi)', 'తులసి', 'herb', 'e', 30, 45, 60, 'low', 1, 12, '🪴', '#00897B', '[]', '[]', '["Sacred plant in Indian homes","Medicinal — great for tea and immunity","Pinch flower buds to prolong leaf production"]'],
    ['lemongrass', 'Lemongrass', 'నిమ్మగడ్డి', 'herb', 'e', 45, 90, 120, 'low', 1, 12, '🌾', '#26C6DA', '[]', '[]', '["Natural mosquito and pest repellent","Use outer stalks in cooking","Division propagation is easiest"]'],
  ];

  const insertMany = db.transaction(() => {
    for (const crop of crops) {
      insertCrop.run(...crop);
    }
  });
  insertMany();

  // Seed default settings
  const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  const defaultSettings = [
    ['theme', 'system'],
    ['garden_width', '15'],
    ['garden_length', '20'],
    ['location', 'Hyderabad, India'],
    ['watering_morning_time', '06:00'],
    ['watering_evening_time', '18:00'],
    ['auto_adjust_weather', 'true'],
    ['notify_watering', 'true'],
    ['notify_harvest', 'true'],
    ['notify_weather', 'true'],
    ['notify_meal_plan', 'true'],
    ['onboarding_completed', 'false'],
  ];

  const insertSettings = db.transaction(() => {
    for (const [key, value] of defaultSettings) {
      insertSetting.run(key, value);
    }
  });
  insertSettings();

  // Seed mock weather data
  seedWeatherData(db);
  seedRecipes(db);
  seedFeedItems(db);
}

function seedWeatherData(db: Database.Database): void {
  const count = db.prepare('SELECT COUNT(*) as count FROM weather_cache').get() as { count: number };
  if (count.count > 0) return;

  const insertWeather = db.prepare(`
    INSERT INTO weather_cache (id, date, temp_current, temp_high, temp_low, humidity,
      condition, icon, wind_speed, rain_chance, uv_index, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const today = new Date();
  const weatherData = [
    [today.toISOString().split('T')[0], 28, 34, 22, 65, 'Partly Cloudy', 'cloud-sun', 12, 10, 6, 'Warm with occasional clouds. Good gardening weather.'],
    [new Date(today.getTime() + 86400000).toISOString().split('T')[0], null, 30, 21, 80, 'Rain', 'cloud-rain', 18, 70, 3, 'Heavy rain expected. Ensure garden drainage.'],
    [new Date(today.getTime() + 172800000).toISOString().split('T')[0], null, 35, 23, 55, 'Sunny', 'sun', 8, 5, 8, 'Clear and hot. Increase watering frequency.'],
  ];

  const insertMany = db.transaction(() => {
    weatherData.forEach((w, i) => {
      insertWeather.run(`weather_${i}`, ...w);
    });
  });
  insertMany();
}

function seedRecipes(db: Database.Database): void {
  const count = db.prepare('SELECT COUNT(*) as count FROM recipes').get() as { count: number };
  if (count.count > 0) return;

  const insertRecipe = db.prepare(`
    INSERT INTO recipes (id, name, telugu_name, meal_type, cuisine, prep_time_min,
      cook_time_min, servings, ingredients, garden_ingredients, instructions, image, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const recipes = [
    ['r1', 'Tomato Rice', 'టమాటో అన్నం', 'lunch', 'Telugu', 10, 25, 4,
      JSON.stringify([{name:'Tomato',quantity:'4 medium',from_garden:true},{name:'Rice',quantity:'2 cups',from_garden:false},{name:'Onion',quantity:'1 large',from_garden:false},{name:'Green Chili',quantity:'3',from_garden:true},{name:'Coriander leaves',quantity:'handful',from_garden:true},{name:'Oil',quantity:'2 tbsp',from_garden:false},{name:'Mustard seeds',quantity:'1 tsp',from_garden:false},{name:'Turmeric',quantity:'1/2 tsp',from_garden:false}]),
      JSON.stringify(['tomato','chili','coriander']),
      JSON.stringify(['Cook rice and set aside','Heat oil, add mustard seeds, curry leaves','Add chopped onions and green chilies','Add tomatoes, salt, turmeric. Cook until soft','Mix in cooked rice, garnish with coriander']),
      null, JSON.stringify(['quick','one-pot','vegan'])],
    ['r2', 'Gongura Pachadi', 'గోంగూర పచ్చడి', 'lunch', 'Telugu', 10, 15, 4,
      JSON.stringify([{name:'Gongura leaves',quantity:'2 bunches',from_garden:true},{name:'Green Chili',quantity:'4',from_garden:true},{name:'Garlic',quantity:'6 cloves',from_garden:true},{name:'Oil',quantity:'2 tbsp',from_garden:false},{name:'Mustard seeds',quantity:'1 tsp',from_garden:false},{name:'Salt',quantity:'to taste',from_garden:false}]),
      JSON.stringify(['gongura','chili','garlic']),
      JSON.stringify(['Wash and chop gongura leaves','Heat oil, add mustard, garlic, chilies','Add gongura leaves, salt','Cook until wilted and tangy','Mash slightly. Serve with rice']),
      null, JSON.stringify(['traditional','telangana','spicy'])],
    ['r3', 'Palak Dal', 'పాలకూర పప్పు', 'dinner', 'Telugu', 10, 30, 4,
      JSON.stringify([{name:'Spinach',quantity:'1 bunch',from_garden:true},{name:'Toor Dal',quantity:'1 cup',from_garden:false},{name:'Tomato',quantity:'1 medium',from_garden:true},{name:'Onion',quantity:'1 small',from_garden:false},{name:'Green Chili',quantity:'2',from_garden:true},{name:'Garlic',quantity:'4 cloves',from_garden:true},{name:'Turmeric',quantity:'1/2 tsp',from_garden:false},{name:'Cumin',quantity:'1 tsp',from_garden:false}]),
      JSON.stringify(['spinach','tomato','chili','garlic']),
      JSON.stringify(['Pressure cook dal with turmeric (3 whistles)','Blanch and chop spinach','Heat oil, add cumin, garlic, onion','Add tomato, chili, cook until soft','Add dal and spinach, simmer 10 min','Serve with rice']),
      null, JSON.stringify(['healthy','protein','comfort-food'])],
    ['r4', 'Bendakaya Fry', 'బెండకాయ వేపుడు', 'lunch', 'Telugu', 10, 20, 4,
      JSON.stringify([{name:'Okra',quantity:'500g',from_garden:true},{name:'Onion',quantity:'1 medium',from_garden:false},{name:'Green Chili',quantity:'2',from_garden:true},{name:'Turmeric',quantity:'1/4 tsp',from_garden:false},{name:'Red Chili powder',quantity:'1 tsp',from_garden:false},{name:'Oil',quantity:'3 tbsp',from_garden:false}]),
      JSON.stringify(['okra','chili']),
      JSON.stringify(['Wash and dry okra completely','Cut into 1/2 inch rings','Heat oil in pan, add okra','Sprinkle turmeric, chili powder, salt','Stir fry on medium heat until crispy','Add sliced onions, cook till golden']),
      null, JSON.stringify(['dry-curry','quick','crispy'])],
    ['r5', 'Upma with Vegetables', 'కూరగాయల ఉప్మా', 'breakfast', 'South Indian', 5, 15, 4,
      JSON.stringify([{name:'Rava (Semolina)',quantity:'1 cup',from_garden:false},{name:'Onion',quantity:'1 small',from_garden:false},{name:'Tomato',quantity:'1 small',from_garden:true},{name:'Green Chili',quantity:'2',from_garden:true},{name:'Coriander leaves',quantity:'for garnish',from_garden:true},{name:'Curry leaves',quantity:'a sprig',from_garden:true},{name:'Mustard seeds',quantity:'1 tsp',from_garden:false}]),
      JSON.stringify(['tomato','chili','coriander','curry_leaves']),
      JSON.stringify(['Dry roast rava until light golden, set aside','Heat oil, add mustard, curry leaves','Add onion, chili, cook until translucent','Add tomato, cook briefly','Add 2.5 cups water, salt, bring to boil','Slowly add rava while stirring','Cook on low heat 2-3 min, garnish with coriander']),
      null, JSON.stringify(['breakfast','quick','vegetarian'])],
    ['r6', 'Pesarattu', 'పెసరట్టు', 'breakfast', 'Andhra', 480, 20, 4,
      JSON.stringify([{name:'Green Moong Dal',quantity:'1 cup',from_garden:false},{name:'Rice',quantity:'1/4 cup',from_garden:false},{name:'Green Chili',quantity:'3',from_garden:true},{name:'Ginger',quantity:'1 inch',from_garden:false},{name:'Onion',quantity:'1 (for stuffing)',from_garden:false},{name:'Coriander',quantity:'for garnish',from_garden:true}]),
      JSON.stringify(['chili','coriander']),
      JSON.stringify(['Soak moong dal and rice for 8 hours','Grind to smooth batter with chili, ginger','Heat dosa tava, pour batter in circle','Spread thin, cook until edges lift','Top with chopped onion if desired','Fold and serve with ginger chutney']),
      null, JSON.stringify(['breakfast','protein','healthy','traditional'])],
    ['r7', 'Vankaya Curry', 'వంకాయ కూర', 'dinner', 'Telugu', 15, 25, 4,
      JSON.stringify([{name:'Brinjal',quantity:'500g (small ones)',from_garden:true},{name:'Onion',quantity:'2 medium',from_garden:false},{name:'Tomato',quantity:'2 medium',from_garden:true},{name:'Green Chili',quantity:'3',from_garden:true},{name:'Peanuts',quantity:'2 tbsp',from_garden:false},{name:'Sesame seeds',quantity:'1 tbsp',from_garden:false},{name:'Tamarind',quantity:'small ball',from_garden:false},{name:'Coriander',quantity:'for garnish',from_garden:true}]),
      JSON.stringify(['brinjal','tomato','chili','coriander']),
      JSON.stringify(['Slit small brinjals into quarters','Roast peanuts, sesame, dry coconut for masala','Grind masala with tamarind to paste','Heat oil, add onions, cook golden','Add tomatoes, spice paste','Add brinjals, salt, little water','Cover and cook until brinjal is soft','Garnish with coriander']),
      null, JSON.stringify(['curry','traditional','telangana'])],
    ['r8', 'Menthi Koora Pappu', 'మెంతికూర పప్పు', 'dinner', 'Telugu', 10, 25, 4,
      JSON.stringify([{name:'Fenugreek leaves',quantity:'2 bunches',from_garden:true},{name:'Toor Dal',quantity:'3/4 cup',from_garden:false},{name:'Tomato',quantity:'1',from_garden:true},{name:'Green Chili',quantity:'2',from_garden:true},{name:'Garlic',quantity:'4 cloves',from_garden:true},{name:'Turmeric',quantity:'1/4 tsp',from_garden:false}]),
      JSON.stringify(['fenugreek','tomato','chili','garlic']),
      JSON.stringify(['Cook dal with turmeric in pressure cooker','Clean and chop fenugreek leaves','Heat oil, add garlic, tomato, chili','Add fenugreek leaves, cook 5 min','Add cooked dal, salt, simmer','Mash slightly, serve with rice']),
      null, JSON.stringify(['dal','healthy','iron-rich'])],
    ['r9', 'Dosa with Tomato Chutney', 'దోస - టమాటో చట్నీ', 'breakfast', 'South Indian', 5, 15, 4,
      JSON.stringify([{name:'Dosa batter',quantity:'2 cups',from_garden:false},{name:'Tomato',quantity:'3 medium',from_garden:true},{name:'Red Chili',quantity:'4 dried',from_garden:false},{name:'Garlic',quantity:'3 cloves',from_garden:true},{name:'Coriander',quantity:'for garnish',from_garden:true}]),
      JSON.stringify(['tomato','garlic','coriander']),
      JSON.stringify(['Heat tava, pour dosa batter, spread thin','Drizzle oil, cook until crispy golden','For chutney: roast tomatoes, chilies, garlic','Grind to coarse paste with salt','Serve dosa with tomato chutney']),
      null, JSON.stringify(['breakfast','crispy','classic'])],
    ['r10', 'Beerakaya Curry', 'బీరకాయ కూర', 'lunch', 'Telugu', 10, 20, 4,
      JSON.stringify([{name:'Ridge Gourd',quantity:'500g',from_garden:true},{name:'Onion',quantity:'1 medium',from_garden:false},{name:'Green Chili',quantity:'2',from_garden:true},{name:'Curry leaves',quantity:'a sprig',from_garden:true},{name:'Mustard seeds',quantity:'1 tsp',from_garden:false},{name:'Turmeric',quantity:'1/4 tsp',from_garden:false}]),
      JSON.stringify(['ridge_gourd','chili','curry_leaves']),
      JSON.stringify(['Peel and chop ridge gourd','Heat oil, add mustard, curry leaves','Add onion, chili, cook until soft','Add ridge gourd pieces, turmeric, salt','Cover and cook on low heat until tender','Dry fry or leave slightly saucy']),
      null, JSON.stringify(['light','healthy','monsoon'])],
  ];

  const insertMany = db.transaction(() => {
    for (const recipe of recipes) {
      insertRecipe.run(...recipe);
    }
  });
  insertMany();
}

function seedFeedItems(db: Database.Database): void {
  const count = db.prepare('SELECT COUNT(*) as count FROM feed_items').get() as { count: number };
  if (count.count > 0) return;

  const insertFeed = db.prepare(`
    INSERT INTO feed_items (id, type, title, description, url, thumbnail, source,
      duration_min, relevant_crops, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const items = [
    ['f1', 'video', 'Tomato Pruning for Maximum Yield', 'Learn the proper way to prune tomato suckers for bigger, healthier tomatoes in your home garden.', 'https://youtube.com/watch?v=example1', null, 'Garden Tips India', 8, JSON.stringify(['tomato']), JSON.stringify(['pruning','yield','beginner'])],
    ['f2', 'article', 'Organic Pest Control for Okra', 'Natural remedies to deal with common okra pests like flea beetles and aphids without harsh chemicals.', 'https://example.com/okra-pests', null, 'Organic Gardening India', 5, JSON.stringify(['okra']), JSON.stringify(['pest-control','organic','neem'])],
    ['f3', 'tip', 'Eggshell Calcium Boost', 'Crush dried eggshells and sprinkle around tomato and chili plants. The calcium prevents blossom end rot.', null, null, 'Garden Wisdom', null, JSON.stringify(['tomato','chili']), JSON.stringify(['fertilizer','calcium','tip'])],
    ['f4', 'video', 'Vertical Gardening with Gourds', 'How to build a simple trellis and train bottle gourd, ridge gourd, and snake gourd for vertical growing.', 'https://youtube.com/watch?v=example2', null, 'Terrace Garden Telugu', 12, JSON.stringify(['bottle_gourd','ridge_gourd','snake_gourd']), JSON.stringify(['trellis','vertical','space-saving'])],
    ['f5', 'article', 'Succession Planting for Year-Round Harvest', 'Plan your sowing schedule so you always have fresh greens. Stagger spinach, fenugreek, and coriander plantings.', 'https://example.com/succession', null, 'Home Garden Magazine', 7, JSON.stringify(['spinach','fenugreek','coriander']), JSON.stringify(['planning','succession','greens'])],
    ['f6', 'tip', 'Neem Oil Spray Recipe', 'Mix 5ml neem oil + 2ml liquid soap in 1 liter water. Spray weekly on all plants for general pest prevention.', null, null, 'Organic Garden Tips', null, JSON.stringify(['tomato','brinjal','okra','chili']), JSON.stringify(['pest-control','neem','organic'])],
    ['f7', 'video', 'Growing Gongura in Hyderabad', 'Complete guide to growing gongura (sorrel) in Telangana climate — from seed to pickle!', 'https://youtube.com/watch?v=example3', null, 'Hyderabad Gardner', 15, JSON.stringify(['gongura']), JSON.stringify(['telangana','traditional','complete-guide'])],
    ['f8', 'article', 'Composting Kitchen Waste for Garden', 'Turn your daily kitchen scraps into rich compost for your vegetable garden in just 45 days.', 'https://example.com/composting', null, 'Sustainable India', 10, JSON.stringify([]), JSON.stringify(['compost','sustainability','soil-health'])],
    ['f9', 'tip', 'Yellow Sticky Traps', 'Place yellow sticky traps near tomato and brinjal plants to catch whiteflies. Replace every 2 weeks.', null, null, 'Garden Wisdom', null, JSON.stringify(['tomato','brinjal']), JSON.stringify(['pest-control','whitefly','trap'])],
    ['f10', 'video', 'Drip Irrigation Setup for Small Gardens', 'Budget-friendly drip irrigation setup for a 15x20 ft garden plot. Save water and time!', 'https://youtube.com/watch?v=example4', null, 'Smart Garden India', 18, JSON.stringify([]), JSON.stringify(['irrigation','drip','water-saving','setup'])],
    ['f11', 'tip', 'Buttermilk Fungicide', 'Mix 1 cup buttermilk in 4 cups water. Spray on leaves affected by powdery mildew. Works great on gourds!', null, null, 'Traditional Remedies', null, JSON.stringify(['bottle_gourd','ridge_gourd','bitter_gourd']), JSON.stringify(['fungal','organic','traditional'])],
    ['f12', 'article', 'Best Winter Vegetables for Hyderabad', 'Top 10 vegetables to grow in Hyderabad during the Rabi (winter) season from October to February.', 'https://example.com/winter-veg-hyd', null, 'Deccan Gardens', 8, JSON.stringify(['spinach','fenugreek','carrot','radish','tomato']), JSON.stringify(['seasonal','winter','planning'])],
  ];

  const insertMany = db.transaction(() => {
    for (const item of items) {
      insertFeed.run(...item);
    }
  });
  insertMany();
}
