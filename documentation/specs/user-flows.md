# User Flows — Vegetable Garden Tracker

## Primary User Flows

---

### UF-1: First Launch / Onboarding
```
[App Launch]
    ↓
[Welcome Screen] → "Welcome to Maa Thota (మా తోట)!"
    ↓
[Garden Setup Wizard]
    ├─ Step 1: Confirm/edit garden dimensions (15ft × 20ft pre-filled)
    ├─ Step 2: Confirm location (Hyderabad, India — auto-detected or manual)
    ├─ Step 3: Choose initial zone layout (recommended layout pre-selected)
    ├─ Step 4: Select crops to start with (seasonal suggestions highlighted)
    └─ Step 5: Set watering schedule preferences
    ↓
[Dashboard] → Garden initialized, first planting suggestions shown
```

---

### UF-2: Daily Garden Check (Primary Loop)
```
[Open App]
    ↓
[Dashboard]
    ├─ View today's weather
    ├─ View pending tasks (watering, harvest, planting)
    ├─ Check CCTV thumbnail
    └─ Review any alerts
    ↓
[Complete Tasks]
    ├─ Mark watering as done (per zone or individual)
    ├─ Log harvest (select crop, quantity)
    └─ Acknowledge alerts
    ↓
[Browse Suggestions] (optional)
    ├─ Tips for current crops
    ├─ Meal plan using garden produce
    └─ Related articles/videos
```

---

### UF-3: Plant New Crop
```
[Garden Map Page]
    ↓
[Select empty cell(s)] → Click or drag-select
    ↓
[Plant Crop Dialog]
    ├─ Browse available crops (filtered by season + zone)
    ├─ View crop details (days to harvest, spacing, companions)
    ├─ Confirm crop selection
    └─ Set planting date (today default)
    ↓
[Cell Updated] → Shows planted state with expected timeline
    ↓
[Toast: "Tomato planted in Zone B! Expected harvest: 75 days"]
```

---

### UF-4: Monitor Crop Growth
```
[Garden Map] → Click on planted cell
    ↓
[Crop Detail Panel slides in]
    ├─ Growth timeline (visual progress bar with stages)
    ├─ Days since planted / days to harvest
    ├─ Watering history
    ├─ Health status (from CCTV analysis)
    ├─ Companion crop suggestions
    ├─ Tips specific to this crop's current stage
    └─ Actions: [Water] [Harvest] [Remove] [View History]
```

---

### UF-5: Harvest a Crop
```
[Garden Map] → Cell showing "Ready to Harvest" (pulsing gold)
    ↓
[Click cell] → Detail panel opens
    ↓
[Click "Harvest" button]
    ↓
[Harvest Dialog]
    ├─ Confirm crop
    ├─ Enter quantity/weight (optional)
    ├─ Take photo (optional — mock)
    └─ Note quality (good/average/poor)
    ↓
[Confirm Harvest]
    ↓
[Cell state → Harvested]
[Toast: "Harvested 2kg Tomatoes! 🍅"]
[Stats updated]
[Meal plan refreshed with new harvest]
    ↓
[Prompt: "Plant next batch? Seasonal suggestion: Spinach"]
```

---

### UF-6: View CCTV Feed
```
[Sidebar → CCTV Monitor]
    ↓
[CCTV Page]
    ├─ Live feed view (mock: rotating garden images)
    ├─ Camera selector (if multiple — mock: "Garden Cam 1")
    ├─ Image analysis overlay (mock)
    │   ├─ Plant health indicators
    │   ├─ Growth detection boxes
    │   └─ Watering status
    ├─ Recent snapshots gallery
    └─ Timeline scrubber (mock playback)
```

---

### UF-7: Check Weather & Garden Alerts
```
[Dashboard Weather Widget] or [Sidebar → Weather]
    ↓
[Weather Page]
    ├─ Current conditions (temp, humidity, wind, UV)
    ├─ 3-day forecast with garden impact
    ├─ Rainfall tracker
    ├─ Special alerts for garden
    │   ├─ "Heavy rain expected — ensure drainage in Zone D"
    │   ├─ "High heat — increase watering frequency"
    │   └─ "Perfect conditions for planting fenugreek"
    └─ Historical weather log
```

---

### UF-8: Weekly Meal Planning
```
[Sidebar → Meal Planner]
    ↓
[Meal Planner Page]
    ├─ This week's crops available/expected harvest
    ├─ Auto-generated meal suggestions using garden produce
    ├─ 7-day meal plan grid
    │   ├─ Each day: Breakfast, Lunch, Dinner
    │   ├─ Recipes using garden crops highlighted in green
    │   └─ Click recipe → ingredients + steps
    ├─ "Refresh Suggestions" button
    └─ Shopping list for non-garden items
```

---

### UF-9: Crop Planning & Scheduling
```
[Sidebar → Crop Planner]
    ↓
[Planner Page]
    ├─ Calendar view: planting and harvest schedule
    ├─ Upcoming actions timeline
    │   ├─ "In 5 days: Sow fenugreek (Zone C)"
    │   ├─ "In 12 days: Harvest radish (Zone D)"
    │   └─ "Next month: Start tomato nursery"
    ├─ Seasonal crop suggestions
    ├─ Succession planting recommendations
    └─ Zone rotation plan
```

---

### UF-10: Browse Tips & Feed
```
[Sidebar → Tips & Feed]
    ↓
[Feed Page]
    ├─ Personalized feed based on current crops
    ├─ Filter: All | Videos | Articles | Tips
    ├─ Cards showing:
    │   ├─ Title, thumbnail, source
    │   ├─ Relevant crops tagged
    │   └─ Estimated read/watch time
    └─ Click card → Open in embedded browser or external link
```

---

### UF-11: Change Theme
```
[Sidebar bottom → Theme Toggle]
    ↓
[Click toggle]
    ↓
[Smooth transition: Light ↔ Dark]
[Preference saved]
```

---

### UF-12: Settings
```
[Sidebar → Settings]
    ↓
[Settings Page]
    ├─ Garden dimensions
    ├─ Location
    ├─ Watering schedule defaults
    ├─ Weather API key
    ├─ Notification preferences
    ├─ Theme (Light / Dark / System)
    ├─ Data export/import
    └─ About & version info
```
