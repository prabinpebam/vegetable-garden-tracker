# Revision 1 — Spec Review, Critique & Recommendations

## Review Summary
A thorough review of all specifications created in Steps 1-5 reveals several gaps, risks, and improvement opportunities.

---

## Critique & Identified Issues

### 1. DATA MODEL GAP
**Issue**: No database schema or data model has been formally specified. The app relies on SQLite but there's no table structure defined.
**Risk**: Inconsistent data handling during implementation.
**Recommendation**: Define complete SQLite schema with all tables, relationships, indexes, and migrations.

### 2. OFFLINE-FIRST WEATHER
**Issue**: Weather integration assumes internet connectivity for OpenWeatherMap API, but no fallback specified.
**Risk**: App feels broken when offline.
**Recommendation**: 
- Cache last 7 days of weather data
- Show "Last updated X ago" with stale data indicator
- Use mock/fallback weather data for demo mode
- Since this is a personal app, hardcode a free API key or make weather entirely mock-based for v1

### 3. MOCK CCTV REALISM
**Issue**: Mock CCTV is mentioned but no specific mock data strategy defined.
**Risk**: Mock looks obviously fake and doesn't demonstrate the feature concept well.
**Recommendation**:
- Include 6-8 static garden images (different times of day, seasons)
- Cycle through images on a timer to simulate "live feed"
- Add mock detection overlay data (bounding boxes with crop labels)
- Pre-generate analysis data tied to each mock image

### 4. MISSING ERROR STATES
**Issue**: UI specs don't cover error states, empty states, or loading states.
**Risk**: Jarring UX when data is loading or missing.
**Recommendation**: Define for each page:
- **Loading**: Skeleton screens matching layout shape
- **Empty**: Friendly illustration + helpful CTA
- **Error**: Recoverable message + retry action

### 5. MEAL PLAN & TIPS: CONTENT SOURCE
**Issue**: Meal plans and tips feed assume dynamic content generation, but no content source is defined.
**Risk**: These features will be empty shells.
**Recommendation**:
- Pre-populate a curated database of 50+ local Telugu/South Indian recipes
- 30+ gardening tips mapped to specific crops
- 20+ mock article/video feed items with real YouTube/article URLs
- Meal planner: algorithm that matches available/upcoming harvests to recipe ingredients

### 6. NOTIFICATION SYSTEM
**Issue**: Notifications mentioned in flows but no system architecture for them.
**Risk**: No way to alert user of important events.
**Recommendation**:
- Use Electron's native notification API for system tray notifications
- In-app notification center (bell icon with badge count)
- Notification types: watering_reminder, harvest_ready, weather_alert, planting_suggestion
- Store notification history in SQLite

### 7. ACCESSIBILITY GAPS
**Issue**: Basic accessibility mentioned in tech research but not baked into component specs.
**Recommendation**:
- Add `role`, `aria-label`, `aria-describedby` to all component prop definitions
- Garden grid: announce cell content on focus
- Progress rings: `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- All color coding must have text/icon alternatives (don't rely on color alone)
- Focus trap in modals
- Skip-to-content link

### 8. DATA SEEDING / INITIAL STATE
**Issue**: First launch shows empty garden. User needs to manually configure everything.
**Risk**: Poor first-run experience, user overwhelmed.
**Recommendation**:
- Onboarding wizard (already in UF-1) should pre-plant a suggested set of seasonal crops
- "Demo mode" with pre-populated data showing a garden in mid-season
- Quick-start templates: "Winter Garden", "Monsoon Garden", "Year-Round Basics"

### 9. GARDEN GRID PERFORMANCE
**Issue**: 300 cells (15×20) with individual React components + animations could be expensive.
**Recommendation**:
- Use CSS Grid (not flexbox) for the garden layout
- Cell hover animations: CSS only (not Framer Motion)
- Virtualization NOT needed at 300 cells, but batch state updates
- Use React.memo on GardenCell components
- Canvas rendering as fallback if perf issues arise

### 10. TESTING STRATEGY DETAIL
**Issue**: TDD mentioned as requirement, but test scenarios not defined.
**Recommendation**: Define specific test suites:
- **Unit (Vitest)**: Store logic, utility functions, date calculations, crop matching algorithm, meal planner algorithm
- **Component (Vitest + Testing Library)**: Each design system component renders, theme switching, responsive behavior
- **E2E (Playwright on Electron)**:
  - Full planting flow (select cell → plant → verify cell state)
  - Harvest flow (click ready cell → harvest → verify stats)
  - Navigation between all pages
  - Theme toggle
  - Settings persistence

---

## Recommended Improvements

### R-1: Add Data Model Specification
Create complete SQLite schema document with:
- `crops` table (catalog of all available crops)
- `plantings` table (what's planted where)
- `harvests` table (harvest logs)
- `watering_logs` table
- `weather_cache` table
- `notifications` table
- `settings` table (key-value)
- `meal_plans` table
- `recipes` table
- `feed_items` table

### R-2: Define Seed Data
Create JSON/SQL seed data for:
- All 25+ local crops with complete attributes
- 50+ local recipes
- 30+ gardening tips
- 20+ feed items (articles/videos)
- Mock weather data for demo

### R-3: Component Empty/Loading States
Add to each component spec:
- Skeleton variant
- Empty state variant with illustration description and CTA
- Error state variant

### R-4: Notification Architecture
Define:
- Notification model
- Trigger conditions
- Priority levels
- Display rules (don't spam)
- Snooze/dismiss behavior

### R-5: Onboarding Templates
Define 3 garden templates:
1. **Quick Start**: 6 easy crops, balanced across zones
2. **Winter Season** (Rabi): Cold-season optimal crops
3. **Monsoon Season** (Kharif): Rain-loving crops

### R-6: Refine E2E Test Plan
Define 10 core E2E scenarios:
1. App launches and shows onboarding on first run
2. Complete onboarding wizard
3. Navigate to each page via sidebar
4. Plant a crop via garden map
5. View crop details
6. Log watering
7. Harvest a crop
8. Toggle theme
9. View weather page
10. Change settings and verify persistence

---

## Priority Assessment

| Issue | Severity | Effort | Priority |
|-------|----------|--------|----------|
| Data Model Gap | High | Medium | P0 |
| Empty/Loading States | Medium | Low | P1 |
| Meal/Tips Content | High | Medium | P1 |
| Mock CCTV Detail | Medium | Low | P1 |
| Notification System | Medium | Medium | P2 |
| Testing Scenarios | High | Low | P0 |
| Accessibility | Medium | Medium | P2 |
| Data Seeding | Medium | Medium | P1 |
| Grid Performance | Low | Low | P2 |
| Weather Offline | Low | Low | P2 |
