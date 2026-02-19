# Task Flows — Detailed Interaction Sequences

## TF-1: Plant a Crop in Garden Grid

### Precondition
User is on Garden Map page. At least one empty cell exists.

### Flow
```
1. User views garden grid (top-down 2D map)
2. User identifies empty cell (dashed border, "+" icon)
3. User clicks empty cell
   → Cell highlights with selection ring
   → "Plant Crop" dialog opens (modal)
4. Dialog shows:
   a. Zone info (e.g., "Zone B — Fruiting Vegetables")
   b. Recommended crops for this zone + current season
   c. Full crop catalog (searchable)
   d. Each crop shows: icon, name, Telugu name, days to harvest, spacing
5. User selects a crop (e.g., Tomato)
   → Companion check runs
   → If bad companion nearby: show warning "⚠ Tomatoes near brinjal — same family"
   → If good companion: show green note "✓ Basil nearby — great companion!"
6. User confirms planting date (default: today)
7. User clicks "Plant"
   → Cell animates: seed drops in
   → State: "Planted"
   → Expected harvest date calculated
   → Database updated
   → Toast: "Tomato planted! Harvest expected around [date]"
8. Dialog closes. Cell shows seed icon with zone color.
```

---

## TF-2: Log Watering

### Precondition
Crops are planted.

### Flow
```
1. Option A: Dashboard "Water Today" quick action
   → Shows zones needing water today
   → User checks zones watered
   → Click "Log Watering"
   → All checked zones logged

2. Option B: Garden Map → select cell(s)
   → Click "Water" action in detail panel
   → Watering logged for selected crops

3. Option C: Bulk action
   → "Water All" button on dashboard
   → Confirmation: "Log watering for all zones?"
   → Confirmed → all zones logged

Post-action:
   → Last watered timestamp updated
   → Watering streak tracked
   → If overdue: alert dismissed
   → Toast: "Watering logged for Zone B, Zone C"
```

---

## TF-3: Harvest a Crop

### Precondition
Crop is in "Ready to Harvest" state (growth >= 100%).

### Flow
```
1. Garden Map shows pulsing gold cells for ready crops
2. User clicks harvest-ready cell
   → Detail panel opens with prominent "Harvest" button
3. User clicks "Harvest"
   → Harvest dialog opens:
     a. Crop info (name, planted date, actual growth days)
     b. Quantity input (number + unit: kg, pieces, bunches)
     c. Quality selector: Good ★★★ / Average ★★ / Poor ★
     d. Notes field (optional)
4. User fills in details
5. User clicks "Confirm Harvest"
   → Cell animates: crop lifts away
   → State: "Harvested" (checkmark, muted)
   → Harvest logged in database
   → Yield stats updated
   → Meal planner notified of new availability
   → Toast: "Harvested 2 kg Tomatoes!"
6. Post-harvest prompt:
   → "What's next for this spot?"
   → Suggestion: "It's October — try planting Spinach!"
   → Options: [Plant New Crop] [Leave Fallow] [Decide Later]
```

---

## TF-4: Respond to Weather Alert

### Trigger
Weather service detects extreme condition.

### Flow
```
1. Alert appears on Dashboard as banner + toast
   → e.g., "🌧 Heavy rain expected tomorrow — check drainage!"
2. Banner shows:
   a. Alert type + severity (info/caution/warning)
   b. Affected zones/crops
   c. Recommended action
   d. Dismiss / Snooze / Take Action
3. "Take Action" opens context-specific guidance:
   → Heavy rain: "Elevate root vegetable beds, cover leafy greens"
   → Heat wave: "Increase watering to 2x daily, add mulch"
   → Frost (rare for Hyderabad): "Cover tender seedlings"
4. User marks action as done
   → Alert marked as handled
   → Logged in activity history
```

---

## TF-5: View Growth Timeline for a Crop

### Flow
```
1. User clicks planted cell in Garden Map
2. Detail panel opens
3. Growth Timeline section shows:
   ┌───────────────────────────────────────────┐
   │ Planted  Sprout  Growing  Flower  Fruit  Harvest │
   │    ●───────●───────●────────○───────○───────○    │
   │    ↑                ↑       |                     │
   │  Day 0          Day 25    Today (Day 32)          │
   │                           Est. Harvest: Day 75    │
   └───────────────────────────────────────────┘
4. Each stage node shows:
   → Date reached (or estimated date)
   → Duration in that stage
   → Click → more details about that stage
5. Progress percentage shown: "43% to harvest"
```

---

## TF-6: Browse and Use Meal Plan

### Flow
```
1. Navigate to Meal Planner page
2. Current week displayed as 7-column grid:
   │ Mon │ Tue │ Wed │ Thu │ Fri │ Sat │ Sun │
   ├─────┤─────┤─────┤─────┤─────┤─────┤─────┤
   │ B   │ B   │ B   │ B   │ B   │ B   │ B   │
   │ L   │ L   │ L   │ L   │ L   │ L   │ L   │
   │ D   │ D   │ D   │ D   │ D   │ D   │ D   │
   
   B = Breakfast, L = Lunch, D = Dinner
   
3. Each meal cell shows:
   → Dish name
   → "🌱 Uses: Tomato, Coriander" (garden-sourced ingredients)
   → Visual tag: green for garden-available, orange for buy-needed
   
4. Click meal → Recipe card expands:
   → Ingredients list (garden items highlighted green)
   → Step-by-step cooking instructions
   → Prep time, cook time, serves
   → "Add non-garden items to shopping list" button
   
5. "Refresh Plan" regenerates suggestions
6. "Shopping List" tab shows combined non-garden needs for the week
```

---

## TF-7: Theme Switch

### Flow
```
1. User clicks theme toggle in sidebar (sun/moon icon)
2. Toggle animates (slide with icon morph)
3. CSS transition class added to body
4. data-theme attribute changes
5. All CSS custom properties swap values
6. Smooth 250ms transition on bg, text, borders
7. Transition class removed after animation
8. Preference saved to storage
```

---

## TF-8: Use Crop Planner

### Flow
```
1. Navigate to Crop Planner
2. Calendar view (default: month view)
3. Calendar shows:
   → Green bars: currently growing crops
   → Blue markers: planned planting dates
   → Gold markers: expected harvest dates
   → Red markers: overdue actions
4. Sidebar shows upcoming actions:
   → "Today: Water Zone A, B, C"
   → "In 3 days: Thin spinach seedlings"
   → "In 2 weeks: Harvest radish (Zone D, Row 3)"
   → "Next month: Start monsoon crop prep"
5. "Add Planting" → opens crop selection for future date
6. "Suggestions" tab → AI-style recommendations:
   → "Based on your empty spots and the season..."
   → Drag suggestion directly onto calendar
```
