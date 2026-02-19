# Implementation Plan — Maa Thota (మా తోట)

## Implementation Principles

### P1: Strict TDD (Test-Driven Development)
- Write tests FIRST for every feature
- Unit tests (Vitest) for all business logic, utilities, and stores
- Component tests (Vitest + Testing Library) for all UI components
- E2E tests (Playwright) for all user flows on actual Electron app
- No mocking DOM in E2E tests — test real rendered UI
- No mocking outcomes of previous steps in E2E — test real data flow
- Minimum 80% code coverage target

### P2: Design System First
- Build all design tokens and base components before feature code
- NEVER hardcode any style value — always use CSS custom properties
- Every visual element must reference the design system
- Components are the single source of truth for UI patterns

### P3: Type Safety
- Strict TypeScript throughout (no `any`)
- Shared types between main and renderer processes
- All database query results typed

### P4: Feature Flag Architecture
- Each major feature can be toggled for incremental delivery
- Allows focused testing per feature

### P5: Atomic Commits
- Each gate completion = commit point
- Meaningful commit messages following conventional commits

### P6: Performance Budget
- App launch < 2s
- Page navigation < 100ms
- Garden grid render < 16ms

---

## Gates & Pass Criteria

### Gate 0: Project Scaffolding
**Pass Criteria:**
- [ ] Electron + Vite + React + TypeScript project initialized
- [ ] Vitest configured and sample test passes
- [ ] Playwright configured for Electron and sample E2E test passes
- [ ] Folder structure matches tech spec
- [ ] ESLint + Prettier configured
- [ ] Git hooks (husky) for pre-commit linting
- [ ] `npm run dev` launches Electron app with blank window
- [ ] `npm run test` runs Vitest
- [ ] `npm run test:e2e` runs Playwright

### Gate 1: Design System Foundation
**Pass Criteria:**
- [ ] CSS token files created (tokens.css, theme-light.css, theme-dark.css)
- [ ] Google Fonts loaded (Nunito, Inter)
- [ ] FontAwesome integrated
- [ ] Global reset/base styles applied
- [ ] Theme toggle works (data-theme attribute switches)
- [ ] All token values render correctly in both themes
- [ ] Vitest: Token presence tests pass
- [ ] Visual: Both themes look correct

### Gate 2: Base UI Components
**Pass Criteria:**
- [ ] Button component (all variants, sizes, states) — tested
- [ ] Card component (all variants) — tested
- [ ] Badge component — tested
- [ ] Input component — tested
- [ ] Select component — tested
- [ ] Toggle/Switch — tested
- [ ] Progress Ring — tested
- [ ] Modal — tested
- [ ] Toast notification system — tested
- [ ] All components use only design tokens (no hardcoded values)
- [ ] All components render in both themes
- [ ] 100% component test coverage

### Gate 3: App Shell & Navigation
**Pass Criteria:**
- [ ] Sidebar navigation component — tested
- [ ] Header component — tested
- [ ] Status bar component — tested
- [ ] React Router setup with all routes
- [ ] Page transition animations working
- [ ] Sidebar collapse/expand — tested
- [ ] Active route indicator — tested
- [ ] E2E: Navigate to each page via sidebar

### Gate 4: Database & Data Layer
**Pass Criteria:**
- [ ] SQLite database initialized via better-sqlite3
- [ ] All tables created (migrations)
- [ ] Seed data loaded (crops, recipes, feed items, mock weather)
- [ ] Database service with CRUD operations for each table
- [ ] Zustand stores for garden state, weather, notifications
- [ ] IPC bridge between main and renderer for DB access
- [ ] Vitest: All DB operations tested
- [ ] Vitest: All store logic tested

### Gate 5: Garden Map Feature
**Pass Criteria:**
- [ ] GardenGrid component renders 15×20 grid — tested
- [ ] GardenCell component with all visual states — tested
- [ ] Zone coloring applied correctly
- [ ] Cell click → selection highlighting
- [ ] Crop Detail Panel (slide-in) — tested
- [ ] Plant Crop dialog — tested
- [ ] Planting flow: select cell → choose crop → confirm → cell updates
- [ ] Growth percentage calculation logic — tested
- [ ] Companion planting warnings — tested
- [ ] E2E: Plant a crop flow
- [ ] E2E: View crop details

### Gate 6: Dashboard Feature
**Pass Criteria:**
- [ ] Dashboard layout with all sections
- [ ] Today's Overview stats (active crops, harvest ready, tasks)
- [ ] Garden Mini Map (condensed clickable version)
- [ ] Today's Tasks list with check/uncheck
- [ ] CCTV thumbnail with link
- [ ] Quick Tips carousel
- [ ] Weather widget on dashboard
- [ ] All dashboard cards use Card component from design system
- [ ] E2E: Dashboard loads with data

### Gate 7: Watering & Harvest
**Pass Criteria:**
- [ ] Watering log flow — select zone/crop → log → timestamp updates
- [ ] Bulk watering (Water All) flow
- [ ] Harvest flow — select harvest-ready cell → enter details → confirm
- [ ] Post-harvest prompt (plant next suggestion)
- [ ] Harvest statistics tracking
- [ ] Watering reminders (notification triggers)
- [ ] Harvest-ready cell pulsing animation
- [ ] E2E: Log watering
- [ ] E2E: Harvest a crop

### Gate 8: Weather Feature
**Pass Criteria:**
- [ ] Weather page layout
- [ ] Mock weather data service (Hyderabad realistic data)
- [ ] Current conditions display
- [ ] 3-day forecast display
- [ ] Garden impact alerts generation
- [ ] Rainfall chart (recharts)
- [ ] Weather cache in SQLite
- [ ] Weather widget on dashboard connected
- [ ] E2E: Weather page renders with data

### Gate 9: Crop Planner Feature
**Pass Criteria:**
- [ ] Calendar view (month)
- [ ] Planting and harvest markers on calendar
- [ ] Upcoming actions sidebar
- [ ] Add future planting plan
- [ ] Seasonal crop suggestions based on empty zones + date
- [ ] Succession planting recommendations
- [ ] E2E: Crop planner shows planned events

### Gate 10: CCTV Monitor Feature
**Pass Criteria:**
- [ ] CCTV page layout
- [ ] Mock image display with time-cycling
- [ ] Mock detection overlay (bounding boxes)
- [ ] Analysis summary panel
- [ ] Recent snapshots gallery
- [ ] Timeline scrubber (mock)
- [ ] Snapshot "capture" action
- [ ] E2E: CCTV page loads mock feed

### Gate 11: Meal Planner Feature
**Pass Criteria:**
- [ ] Meal planner page layout
- [ ] Garden harvest availability display
- [ ] Weekly meal grid (7 days × 3 meals)
- [ ] Recipe matching algorithm (garden crops → recipes)
- [ ] Recipe detail view
- [ ] Shopping list generation
- [ ] Refresh plan action
- [ ] E2E: Meal planner shows meals

### Gate 12: Tips & Feed Feature
**Pass Criteria:**
- [ ] Feed page layout
- [ ] Feed cards (article, video, tip types)
- [ ] Filter by type
- [ ] Personalized feed based on current crops
- [ ] Feed items from seed data
- [ ] Bookmark functionality
- [ ] E2E: Feed page renders items

### Gate 13: Settings & Onboarding
**Pass Criteria:**
- [ ] Settings page with all sections
- [ ] Settings persistence in SQLite
- [ ] Theme preference setting (Light/Dark/System)
- [ ] Onboarding wizard (first-launch detection)
- [ ] Garden template selection
- [ ] Data export/import
- [ ] E2E: Complete onboarding
- [ ] E2E: Settings persistence

### Gate 14: Notifications & Polish
**Pass Criteria:**
- [ ] Notification center (bell icon + dropdown)
- [ ] Notification badge count
- [ ] Notification triggers working (all types)
- [ ] Electron native notifications for background alerts
- [ ] All micro-interactions implemented per spec
- [ ] All loading/empty/error states
- [ ] Reduce motion support
- [ ] Performance check against budgets
- [ ] Full E2E suite passes (all 10 scenarios)

### Gate 15: Final QA & Release
**Pass Criteria:**
- [ ] All unit tests pass (80%+ coverage)
- [ ] All E2E tests pass
- [ ] Both themes visually verified
- [ ] No hardcoded styles anywhere
- [ ] Electron build produces installable binary
- [ ] README complete
- [ ] All documentation up to date

---

## Feature Implementation Status Tracker

| # | Feature | Gate | Status | Tests Written | Tests Passing |
|---|---------|------|--------|---------------|---------------|
| 1 | Project Scaffolding | G0 | Not Started | — | — |
| 2 | Design Tokens & Themes | G1 | Not Started | — | — |
| 3 | Button Component | G2 | Not Started | — | — |
| 4 | Card Component | G2 | Not Started | — | — |
| 5 | Badge Component | G2 | Not Started | — | — |
| 6 | Input Component | G2 | Not Started | — | — |
| 7 | Select Component | G2 | Not Started | — | — |
| 8 | Toggle Component | G2 | Not Started | — | — |
| 9 | Progress Ring | G2 | Not Started | — | — |
| 10 | Modal Component | G2 | Not Started | — | — |
| 11 | Toast System | G2 | Not Started | — | — |
| 12 | Sidebar Navigation | G3 | Not Started | — | — |
| 13 | App Shell Layout | G3 | Not Started | — | — |
| 14 | SQLite Database | G4 | Not Started | — | — |
| 15 | Data Stores | G4 | Not Started | — | — |
| 16 | Seed Data | G4 | Not Started | — | — |
| 17 | Garden Grid | G5 | Not Started | — | — |
| 18 | Crop Planting Flow | G5 | Not Started | — | — |
| 19 | Dashboard | G6 | Not Started | — | — |
| 20 | Watering System | G7 | Not Started | — | — |
| 21 | Harvest System | G7 | Not Started | — | — |
| 22 | Weather Feature | G8 | Not Started | — | — |
| 23 | Crop Planner | G9 | Not Started | — | — |
| 24 | CCTV Monitor | G10 | Not Started | — | — |
| 25 | Meal Planner | G11 | Not Started | — | — |
| 26 | Tips & Feed | G12 | Not Started | — | — |
| 27 | Settings | G13 | Not Started | — | — |
| 28 | Onboarding | G13 | Not Started | — | — |
| 29 | Notifications | G14 | Not Started | — | — |
| 30 | Polish & Animations | G14 | Not Started | — | — |
| 31 | Final QA | G15 | Not Started | — | — |

---

## Estimated Implementation Order

```
Week 1: G0 (Scaffolding) → G1 (Design System) → G2 (Base Components)
Week 2: G3 (App Shell + Nav) → G4 (Database & Data)
Week 3: G5 (Garden Map) → G6 (Dashboard)
Week 4: G7 (Water/Harvest) → G8 (Weather)
Week 5: G9 (Planner) → G10 (CCTV) → G11 (Meal Plan)
Week 6: G12 (Tips) → G13 (Settings/Onboarding) → G14 (Notifications)
Week 7: G15 (Final QA + Release)
```
