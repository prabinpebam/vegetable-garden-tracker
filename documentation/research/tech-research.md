# Tech Research — Vegetable Garden Tracker

## Tech Stack Selection

### Core Platform: Electron
- **Electron**: Desktop app framework using Chromium + Node.js
- **Version**: Electron 28+ (latest stable)
- **Renderer**: React 18+ with TypeScript
- **Build Tool**: Vite (fast HMR, optimized bundling for Electron)
- **Electron Builder**: electron-builder for packaging

### Frontend Framework & Libraries
| Library | Purpose | Version |
|---------|---------|---------|
| React 18 | UI framework | ^18.2 |
| TypeScript | Type safety | ^5.3 |
| React Router | Navigation | ^6.x |
| Zustand | State management (lightweight, no boilerplate) | ^4.x |
| date-fns | Date manipulation (tree-shakeable) | ^3.x |
| FontAwesome | Icons (per requirement) | ^6.x |
| Framer Motion | Animations & micro-interactions | ^11.x |
| recharts | Charts (weather, growth tracking) | ^2.x |

### Styling Approach
- **CSS Modules** with CSS custom properties (design tokens)
- Global token system (no hardcoded local styles — per requirement)
- Theme switching via CSS custom properties on `:root`
- Responsive within Electron window (min-width: 900px)

### Testing (Strict TDD — per requirement)
| Tool | Type | Purpose |
|------|------|---------|
| Vitest | Unit/Integration | Component & logic testing |
| Playwright | E2E | Full behavioral testing on actual Electron app |
| @testing-library/react | Unit helpers | DOM queries for Vitest |

#### E2E Testing Strategy (Critical Requirements)
- Launch actual Electron app (no DOM mocking)
- Simulate real user behavior (click, type, navigate)
- No mocking of previous step outcomes
- Test real data flow end-to-end
- Use Playwright's Electron support (`electron.launch()`)

### Data Storage
- **SQLite** via `better-sqlite3` — Local database for all garden data
- **Schema**: Crops, plantings, harvests, watering logs, weather cache
- No cloud dependency — fully offline-first

### Mock CCTV / Image Recognition
- Mock CCTV: static/rotating garden images with simulated live feed UI
- Image recognition mock: simulated plant health analysis with staged data
- Architecture ready for real camera integration (RTSP/HTTP camera feed)
- Future: TensorFlow.js or ONNX runtime for real plant detection

### Weather Integration
- **OpenWeatherMap API** (free tier: 1000 calls/day)
- Cache weather data locally in SQLite
- 3-day forecast + current conditions
- Hyderabad-specific alerts (heat waves, heavy rain warnings)

### Project Structure
```
vegetable-garden-tracker/
├── documentation/           # All docs (per requirement)
├── src/
│   ├── main/               # Electron main process
│   │   ├── index.ts
│   │   ├── database/       # SQLite setup & migrations
│   │   └── services/       # Weather API, notifications
│   ├── renderer/           # React frontend
│   │   ├── App.tsx
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/         # Design system components
│   │   │   └── garden/     # Garden-specific components
│   │   ├── pages/          # Route pages
│   │   ├── hooks/          # Custom React hooks
│   │   ├── stores/         # Zustand stores
│   │   ├── styles/         # Global styles, tokens, themes
│   │   │   ├── tokens.css  # Design tokens
│   │   │   ├── theme-light.css
│   │   │   ├── theme-dark.css
│   │   │   └── global.css
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript type definitions
│   └── shared/             # Shared between main & renderer
│       └── types.ts
├── tests/
│   ├── unit/               # Vitest unit tests
│   ├── integration/        # Vitest integration tests
│   └── e2e/                # Playwright E2E tests
├── assets/                 # Static assets (images, fonts)
├── electron-builder.yml    # Build configuration
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Key Architecture Decisions

### 1. Offline-First Design
All data stored locally. Weather API calls cached. App fully functional without internet.

### 2. Event-Driven Updates
Garden state changes emit events. UI reactively updates. Notifications triggered by state changes.

### 3. Plugin-Ready Mock System
Mock CCTV and image recognition designed as plugins — swap mock for real implementation without touching UI code.

### 4. Design Token Architecture
Single source of truth for all visual properties. Theme switching changes token values, not component code.

### 5. Strict Component Reuse
Every UI element built from design system components. No one-off styled elements.

## Performance Targets
- App launch: < 2 seconds
- Page navigation: < 100ms
- Garden grid render (300 cells): < 16ms (60fps)
- Database queries: < 50ms
- Theme switch: < 100ms (no flash)

## Accessibility
- Keyboard navigation for all interactive elements
- ARIA labels on garden grid cells
- High contrast mode support
- Screen reader friendly crop status announcements
