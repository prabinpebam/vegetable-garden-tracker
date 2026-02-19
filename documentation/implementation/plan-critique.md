# Implementation Plan Critique & Improvements

## Critique

### C1: Gate 2 is Too Large
**Issue**: Gate 2 includes 9 UI components. If any one blocks, the entire gate stalls.
**Improvement**: Split into G2a (essential components: Button, Card, Badge, Input, Toggle) and G2b (extended: Select, Progress Ring, Modal, Toast). G2a unblocks G3 immediately.

### C2: E2E Tests Deferred Too Late
**Issue**: E2E tests first appear at Gate 3. The E2E infrastructure should be proven at Gate 0.
**Improvement**: Gate 0 must include a passing E2E test that launches the Electron app and verifies the window opens. This validates the Playwright-Electron setup early.

### C3: No IPC Design Specified
**Issue**: Electron requires IPC (Inter-Process Communication) between main and renderer. No pattern defined.
**Improvement**: Add IPC channel design to Gate 4. Use `contextBridge` + `ipcRenderer.invoke` pattern. Define typed IPC handlers.

### C4: Seed Data Could Be Separate Gate
**Issue**: Seed data is bundled with Gate 4 (Database). Seed data creation is content work, not engineering.
**Improvement**: Seed data can be created as JSON files in parallel and loaded during Gate 4 DB initialization. Keep them in Gate 4 but as separate files that don't block DB architecture.

### C5: Missing Responsive Behavior for Window Resize
**Issue**: Electron windows can be resized. No min-width or responsive behavior specified.
**Improvement**: Set min-width 900px on Electron window. Define layout breakpoints for sidebar collapse at < 1000px.

### C6: No Build/Package Gate
**Issue**: Gate 15 mentions "produces installable binary" but no build config work is planned.
**Improvement**: Add electron-builder configuration to Gate 0. Verify `npm run build` produces a binary.

### C7: Garden Grid Cell Size Needs to Be Dynamic
**Issue**: Fixed 48px cell size may not fit all window sizes. 15 cols × 48px = 720px, fine. But 20 rows × 48px = 960px, may need scrolling.
**Improvement**: Make cell size responsive: `min(48px, (available-height - header) / 20)`. Add scroll fallback for small windows.

---

## Revised Implementation Order

Based on critique, the improved gate sequence:

```
Gate 0: Project Scaffolding (includes build config + basic E2E setup)
Gate 1: Design System Foundation (tokens, themes, fonts)
Gate 2a: Core UI Components (Button, Card, Badge, Input, Toggle)
Gate 2b: Extended UI Components (Select, Progress, Modal, Toast)
Gate 3: App Shell & Navigation (sidebar, header, routing, IPC bridge)
Gate 4: Database & Data Layer (SQLite, seed data, stores, IPC handlers)
Gate 5: Garden Map (grid, cell, planting flow)
Gate 6: Dashboard (overview, minimap, tasks)
Gate 7: Watering & Harvest (logging, animations)
Gate 8: Weather (mock data, display, alerts)
Gate 9: Crop Planner (calendar, suggestions)
Gate 10: CCTV Monitor (mock feed, analysis)
Gate 11: Meal Planner (recipes, matching, shopping list)
Gate 12: Tips & Feed (personalized feed)
Gate 13: Settings & Onboarding (wizard, persistence)
Gate 14: Notifications & Polish (all notifications, animations, a11y)
Gate 15: Final QA & Release (full test suite, build, README)
```

## Additional Improvements Applied

### IPC Channel Design (Added to Gate 3/4)
```typescript
// IPC Channels
type IpcChannels = {
  // Database operations
  'db:crops:getAll': () => Crop[];
  'db:crops:getById': (id: string) => Crop | null;
  'db:plantings:getAll': () => Planting[];
  'db:plantings:create': (planting: NewPlanting) => Planting;
  'db:plantings:update': (id: string, data: Partial<Planting>) => Planting;
  'db:plantings:delete': (id: string) => void;
  'db:watering:log': (data: NewWateringLog) => WateringLog;
  'db:harvests:create': (data: NewHarvest) => Harvest;
  'db:weather:getCurrent': () => WeatherData;
  'db:weather:getForecast': () => WeatherForecast[];
  'db:settings:get': (key: string) => string | null;
  'db:settings:set': (key: string, value: string) => void;
  'db:notifications:getUnread': () => Notification[];
  'db:notifications:markRead': (id: string) => void;
  'db:recipes:getAll': () => Recipe[];
  'db:mealPlans:getWeek': (weekStart: string) => MealPlan[];
  'db:feedItems:getAll': (filter?: FeedFilter) => FeedItem[];
  // App operations
  'app:getTheme': () => 'light' | 'dark' | 'system';
  'app:setTheme': (theme: 'light' | 'dark' | 'system') => void;
  'app:isFirstLaunch': () => boolean;
  'app:completeOnboarding': () => void;
};
```

### Electron Window Config (Added to Gate 0)
```typescript
const mainWindow = new BrowserWindow({
  width: 1280,
  height: 800,
  minWidth: 900,
  minHeight: 600,
  frame: false, // Custom title bar
  titleBarStyle: 'hidden',
  webPreferences: {
    preload: path.join(__dirname, 'preload.js'),
    contextIsolation: true,
    nodeIntegration: false,
  }
});
```

## Final Assessment
The implementation plan is solid and comprehensive. With the above improvements:
- Risk of blocked gates is reduced by splitting Gate 2
- E2E test infra is validated early in Gate 0
- IPC pattern is defined before implementation
- Build pipeline is proven from the start
- Responsive behavior is accounted for

**Proceed with implementation.**
