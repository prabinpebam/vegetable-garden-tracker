# Layout Design — Vegetable Garden Tracker

## App Shell Layout

### Structure
```
┌─────────────────────────────────────────────────────────────┐
│ [Electron Title Bar - Custom]                    [─][□][×]  │
├──────────┬──────────────────────────────────────────────────┤
│          │  [Header: Page Title + Breadcrumb + Actions]      │
│          ├──────────────────────────────────────────────────┤
│ Sidebar  │                                                   │
│ (260px)  │              Main Content Area                    │
│          │              (scrollable)                         │
│          │                                                   │
│          │                                                   │
│          │                                                   │
│ ──────── │                                                   │
│ Settings │                                                   │
│ Theme ◐  │                                                   │
├──────────┴──────────────────────────────────────────────────┤
│ [Status Bar: Connection status | Weather | Time]             │
└─────────────────────────────────────────────────────────────┘
```

### Sidebar
- Width: 260px (collapsible to 64px icon-only)
- Background: `--color-surface`
- Border-right: 1px `--color-border-subtle`
- App logo/name top section (64px height)
- Navigation items with icons + labels
- Active item: `--color-primary` bg at 10%, left border accent
- Hover: `--color-surface-hover`
- Bottom section: Settings + Theme toggle
- Collapse button at bottom of nav area

### Header
- Height: 56px
- Background: `--color-surface-elevated`
- Left: Page title (h2) + optional breadcrumb
- Right: Quick actions (notifications bell, search)
- Bottom border: 1px `--color-border-subtle`

### Content Area
- Background: `--color-background`
- Padding: `--space-xl` all sides
- Max width: 1400px, centered
- Scroll: vertical, smooth

### Status Bar
- Height: 28px
- Background: `--color-surface`
- Font: `--font-size-caption`
- Left: "Connected" / "Offline" status dot
- Center: Current weather quick view
- Right: Current time

---

## Page Layouts

### 1. Dashboard Page
```
┌──────────────────────────────────────────────────────────┐
│ Dashboard                          [🔔 3]  [🔍 Search]  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌────────────────────────────┐ ┌─────────────────────┐  │
│ │     Today's Overview       │ │   Weather Widget    │  │
│ │  ┌──────┐ ┌──────┐ ┌────┐ │ │  28°C ⛅ Partly     │  │
│ │  │Active│ │Ready │ │Tasks│ │ │  Cloudy             │  │
│ │  │Crops │ │to    │ │Today│ │ │  H:34° L:22°        │  │
│ │  │  12  │ │Harv. │ │  5  │ │ │  [3-day forecast]   │  │
│ │  └──────┘ │  3   │ └────┘ │ └─────────────────────┘  │
│ │           └──────┘        │                            │
│ └────────────────────────────┘                            │
│                                                          │
│ ┌─────────────────────────────────────────────────────┐  │
│ │              Garden Mini Map (clickable)              │  │
│ │  ┌─────────────────────────────────────────────┐    │  │
│ │  │ 15×20 grid — condensed view                  │    │  │
│ │  │ Color-coded by zone, icons per crop          │    │  │
│ │  │ Pulsing cells for harvest-ready              │    │  │
│ │  └─────────────────────────────────────────────┘    │  │
│ │  [View Full Garden Map →]                            │  │
│ └─────────────────────────────────────────────────────┘  │
│                                                          │
│ ┌────────── Today's Tasks ──────────┐ ┌── CCTV ──────┐  │
│ │ ☐ Water Zone A, B, C              │ │ [Live thumb]  │  │
│ │ ☐ Harvest radish (Zone D)         │ │ Last: 2m ago  │  │
│ │ ☐ Check tomato stakes             │ │ [View Feed →] │  │
│ │ ✓ Applied neem spray (done)       │ └───────────────┘  │
│ │ [+ Add Task]                      │                    │
│ └────────────────────────────────────┘                    │
│                                                          │
│ ┌─────────── Quick Tips ─────────────────────────────┐  │
│ │ [Tip Card 1] [Tip Card 2] [Tip Card 3]  [→ More]  │  │
│ └─────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

### 2. Garden Map Page
```
┌──────────────────────────────────────────────────────────┐
│ Garden Map           [Zone Filter ▾] [+ Plant] [⟳ Reset] │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌──── Zone Legend ─────────────────────────────────────┐ │
│ │ 🟢 A: Trellis  🟠 B: Fruiting  🟡 C: Leafy         │ │
│ │ 🟤 D: Root     🩷 E: Perennial  ⬜ Path             │ │
│ └──────────────────────────────────────────────────────┘ │
│                        N                                 │
│                        ↑                                 │
│ ┌──────────────── Garden Grid ─────────────────────────┐│
│ │ [Cell][Cell][Cell][Cell][Cell]...(15 cols)            ││
│ │ [Cell][Cell][Cell][Cell][Cell]...                     ││
│ │ ...                                                   ││
│ │ ...(20 rows)                                          ││
│ │ Each cell: 48px × 48px, zone-colored                 ││
│ │ Crop icon + growth ring overlay                       ││
│ └──────────────────────────────────────────────────────┘│
│                        ↓                                 │
│                        S                                 │
│                                                          │
│ ┌── Selected Crop Detail Panel (slides from right) ───┐ │
│ │ When a cell is clicked, this panel slides in:        │ │
│ │ - Crop name + Telugu name                            │ │
│ │ - Growth stage + progress                            │ │
│ │ - Planted date / Harvest estimate                    │ │
│ │ - Watering log                                       │ │
│ │ - Actions: [💧Water] [🌿Harvest] [🗑Remove]         │ │
│ │ - Tips for this crop                                 │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 3. CCTV Monitor Page
```
┌──────────────────────────────────────────────────────────┐
│ CCTV Monitor          [Camera: Garden Cam 1 ▾] [⟳ Refresh]│
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌────────────────── Live Feed ──────────────────────┐   │
│ │                                                    │   │
│ │     [Mock garden image with overlay boxes]         │   │
│ │     Analysis overlay:                              │   │
│ │     ┌───────┐                                      │   │
│ │     │Tomato │ Health: Good ●                       │   │
│ │     └───────┘                                      │   │
│ │              ┌──────┐                              │   │
│ │              │Okra  │ Health: Needs Water ●        │   │
│ │              └──────┘                              │   │
│ │                                                    │   │
│ │ [▶ Pause] [📷 Snapshot] [🔍 Analyze]    16:9      │   │
│ └────────────────────────────────────────────────────┘   │
│                                                          │
│ ┌── Analysis Summary ──┐  ┌── Recent Snapshots ───────┐ │
│ │ Plants detected: 18  │  │ [Thu 5pm] [Thu 8am]       │ │
│ │ Health: 85% Good     │  │ [Wed 5pm] [Wed 8am]       │ │
│ │ Water status: OK     │  │ [Tue 5pm] [Tue 8am]       │ │
│ │ Growth: On track     │  │                            │ │
│ └──────────────────────┘  └────────────────────────────┘ │
│                                                          │
│ ┌── Timeline ─────────────────────────────────────────┐ │
│ │ [─────●─────────────────────────────] 4:32 PM today │ │
│ │ [◄ Prev Day]                          [Next Day ►]  │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 4. Crop Planner Page
```
┌──────────────────────────────────────────────────────────┐
│ Crop Planner       [Month ▾] [+ Add Plan] [📅 Calendar]  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌────────── Calendar View ─────────────────────────────┐│
│ │     Mon   Tue   Wed   Thu   Fri   Sat   Sun          ││
│ │  ┌─────┬─────┬─────┬─────┬─────┬─────┬─────┐       ││
│ │  │  1  │  2  │  3  │  4  │  5  │  6  │  7  │       ││
│ │  │ 🌱  │     │💧   │     │     │  🌱 │     │       ││
│ │  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤       ││
│ │  │  8  │  9  │ 10  │ 11  │ 12  │ 13  │ 14  │       ││
│ │  │     │     │     │ 🥕  │     │     │     │       ││
│ │  └─────┴─────┴─────┴─────┴─────┴─────┴─────┘       ││
│ │  🌱 = Planting    🥕 = Harvest    💧 = Special Water ││
│ └──────────────────────────────────────────────────────┘│
│                                                          │
│ ┌── Upcoming Actions ──────┐ ┌── Suggestions ─────────┐│
│ │ Today                    │ │ Based on season & space:││
│ │  • Water all zones       │ │                         ││
│ │ This Week                │ │ 🌱 Plant Fenugreek     ││
│ │  • Harvest Radish (Day5) │ │    Zone C, Row 3-4     ││
│ │  • Thin spinach (Day3)   │ │    Quick 20-day crop   ││
│ │ Next 2 Weeks             │ │                         ││
│ │  • Sow coriander (Day10) │ │ 🌱 Start Tomato nursery││
│ │  • Prep Zone A trellis   │ │    For winter season   ││
│ └──────────────────────────┘ └─────────────────────────┘│
└──────────────────────────────────────────────────────────┘
```

### 5. Meal Planner Page
```
┌──────────────────────────────────────────────────────────┐
│ Meal Planner       [This Week ▾] [⟳ Refresh] [🛒 List]   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌── Garden Harvest Available ─────────────────────────┐ │
│ │ 🍅 Tomato (2kg)  🌿 Coriander  🥬 Spinach (500g)   │ │
│ │ 🌶 Chili (200g)  🫘 Ridge Gourd (coming in 3 days) │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌─ Mon ──┬─ Tue ──┬─ Wed ──┬─ Thu ──┬─ Fri ──┬─ Sat ─┐│
│ │Upma w/ │Dosa w/ │Idli w/ │Poha w/│Pesarattu│Pongal ││
│ │tomato🌱│chutney │sambar🌱│greens🌱│        │  w/   ││
│ │        │  🌱    │        │       │        │curry🌱││
│ ├────────┼────────┼────────┼───────┼────────┼───────┤│
│ │Tomato  │Gongura │Palak   │Bendi  │Vankaya │Sambar ││
│ │Rice 🌱 │Rice 🌱 │Dal 🌱  │fry 🌱 │curry 🌱│Rice 🌱││
│ ├────────┼────────┼────────┼───────┼────────┼───────┤│
│ │Chapati │Biryani │Curry   │Roti w/│Pesarattu│Dosa  ││
│ │w/curry │  veg 🌱│leaf 🌱 │dal 🌱 │ fry 🌱 │w/chut││
│ └────────┴────────┴────────┴───────┴────────┴───────┘│
│                                                          │
│ 🌱 = Uses garden produce                                │
│                                                          │
│ ┌── Shopping List (non-garden items) ──────────────────┐│
│ │ ☐ Rice (5kg)     ☐ Dal (1kg)    ☐ Oil              ││
│ │ ☐ Onions (2kg)   ☐ Potatoes     ☐ Spices           ││
│ └──────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────┘
```

### 6. Weather Page
```
┌──────────────────────────────────────────────────────────┐
│ Weather — Hyderabad             [⟳ Refresh] [📍 Location] │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌──────────────── Current Conditions ─────────────────┐ │
│ │           28°C                                       │ │
│ │         ⛅ Partly Cloudy                              │ │
│ │   Humidity: 65%  │  Wind: 12 km/h  │  UV: 6         │ │
│ │   Feels like: 31°C                                   │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌──────── 3-Day Forecast ─────────────────────────────┐ │
│ │  Today      │  Tomorrow   │  Day After              │ │
│ │  ⛅ 34/22   │  🌧 30/21   │  ☀ 35/23               │ │
│ │  Rain: 10%  │  Rain: 70%  │  Rain: 5%              │ │
│ │             │  ⚠ Heavy    │                         │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── Garden Impact Alerts ─────────────────────────────┐ │
│ │ ⚠ Tomorrow: Heavy rain — ensure Zone D drainage     │ │
│ │ ℹ High UV today — afternoon shade for new seedlings  │ │
│ │ ✓ Good watering conditions this evening              │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── Rainfall Chart (last 30 days) ────────────────────┐ │
│ │  [Bar chart showing daily rainfall amounts]          │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 7. Tips & Feed Page
```
┌──────────────────────────────────────────────────────────┐
│ Tips & Feed        [All ▾] [🎬Videos] [📰Articles] [💡Tips]│
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌── Personalized for: Tomato, Spinach, Okra ──────────┐ │
│ │                                                      │ │
│ │ ┌────────────────────────────────────────────┐       │ │
│ │ │ 🎬 "Tomato pruning for maximum yield"      │       │ │
│ │ │    YouTube • 8 min • Relevant: 🍅 Tomato   │       │ │
│ │ │    [Thumbnail]                              │       │ │
│ │ └────────────────────────────────────────────┘       │ │
│ │                                                      │ │
│ │ ┌────────────────────────────────────────────┐       │ │
│ │ │ 📰 "Organic pest control for okra"         │       │ │
│ │ │    AgriArticles • 5 min read • 🫘 Okra     │       │ │
│ │ └────────────────────────────────────────────┘       │ │
│ │                                                      │ │
│ │ ┌────────────────────────────────────────────┐       │ │
│ │ │ 💡 Tip: "Add crushed eggshells around      │       │ │
│ │ │    tomato plants for calcium boost"          │       │ │
│ │ │    Relevant: 🍅 Tomato                       │       │ │
│ │ └────────────────────────────────────────────┘       │ │
│ │                                                      │ │
│ │ [Load More]                                          │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 8. Settings Page
```
┌──────────────────────────────────────────────────────────┐
│ Settings                                                  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌── Garden Setup ─────────────────────────────────────┐ │
│ │ Garden Width:  [15] ft    Garden Length: [20] ft     │ │
│ │ Location: [Hyderabad, India]  Climate: Tropical      │ │
│ │ [Reconfigure Garden Layout]                          │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── Appearance ───────────────────────────────────────┐ │
│ │ Theme:  ○ Light  ○ Dark  ● System                   │ │
│ │ Sidebar: [Expanded ▾]                                │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── Watering Schedule ────────────────────────────────┐ │
│ │ Default reminder: [6:00 AM ▾] and [6:00 PM ▾]       │ │
│ │ Auto-adjust for weather: [✓]                         │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── Notifications ────────────────────────────────────┐ │
│ │ Watering reminders: [✓]                              │ │
│ │ Harvest alerts: [✓]                                  │ │
│ │ Weather warnings: [✓]                                │ │
│ │ Weekly meal plan: [✓]                                │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── Data ─────────────────────────────────────────────┐ │
│ │ [Export Data]  [Import Data]  [Reset All Data]       │ │
│ └──────────────────────────────────────────────────────┘ │
│                                                          │
│ ┌── About ────────────────────────────────────────────┐ │
│ │ Maa Thota v1.0.0 • Built with Electron + React      │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```
