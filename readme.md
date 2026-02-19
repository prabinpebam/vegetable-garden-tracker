# 🌱 Maa Thota (మా తోట) — Our Garden

A personal vegetable garden tracker desktop app built for a 15ft × 20ft garden plot in Hyderabad, India. Track crops, plan harvests, monitor growth, get weather insights, and discover recipes — all with a warm, earthy aesthetic.

![Electron](https://img.shields.io/badge/Electron-28+-47848F?logo=electron)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

### 🗺️ Interactive Garden Map
- Visual 15 × 20 cell grid reflecting the actual garden layout
- 5 distinct zones (A–E) with color-coded backgrounds
- Click any cell to view crop details, water, harvest, or plant
- Growth stage indicators with progress rings

### 📹 CCTV Monitor (Mock)
- Canvas-based simulated garden surveillance feed
- Real-time scan lines, timestamp overlay, and zone rendering
- Plant detection indicators and zone activity feed

### 📊 Dashboard
- At-a-glance stats: crops growing, harvest-ready, watered today, weather
- Garden overview with per-zone progress
- Recent notifications and quick action buttons

### 🌾 Crop Planner
- 22 locally-relevant vegetable varieties with Telugu names
- Season-aware planting calendar (Kharif / Rabi / Zaid / Year-round)
- Companion planting recommendations
- Zone and season filters

### 🌤️ Weather Insights
- Current conditions: temperature, humidity, wind, rain, UV index
- 7-day forecast with temperature and rainfall charts (recharts)
- Garden-specific weather advisories

### 🍛 Meal Planner
- Weekly planner across 4 meal types (Breakfast, Lunch, Dinner, Snack)
- Recipe library featuring South Indian / Telugu cuisine
- Ingredients cross-referenced with garden crops at harvest maturity

### 📰 Tips Feed
- Curated gardening tips, articles, and video suggestions
- Filterable by type (tip, article, video) and searchable
- Bookmark functionality and relevant crop tags

### ⚙️ Settings
- Light / Dark / System theme with smooth transitions
- Garden dimensions and location configuration
- Watering schedule management
- Notification preferences

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop Shell | Electron 28+ |
| UI Framework | React 19 + TypeScript 5.7 |
| Build Tool | Vite 7 |
| State Management | Zustand |
| Database | better-sqlite3 (WAL mode) |
| Animations | Framer Motion |
| Charts | Recharts |
| Icons | FontAwesome Free |
| Styling | CSS Modules + CSS Custom Properties (design tokens) |
| Unit Tests | Vitest + React Testing Library |
| E2E Tests | Playwright |

---

## Project Structure

```
vegetable-garden-tracker/
├── documentation/          # Research, design system, specs, reviews, implementation plan
│   ├── research/           # Climate data, garden layout, tech research
│   ├── design/             # Design system, tokens, components, themes
│   ├── specs/              # User flows, task flows, layout design, UI design
│   ├── reviews/            # Revision critiques and updated specs
│   └── implementation/     # Implementation plan and critique
├── src/
│   ├── main/               # Electron main process
│   │   ├── index.ts        # BrowserWindow creation, app lifecycle
│   │   ├── preload.ts      # Context bridge (IPC whitelist)
│   │   ├── ipc-handlers.ts # All IPC handler registrations
│   │   └── database/       # SQLite init, migrations, seed data
│   ├── renderer/           # React frontend (Vite root)
│   │   ├── components/
│   │   │   ├── ui/         # Button, Card, Badge, Input, Select, Toggle, ProgressRing, Modal, Toast
│   │   │   ├── layout/     # Sidebar, Header
│   │   │   └── garden/     # GardenCell, GardenGrid, CropDetailPanel
│   │   ├── pages/          # Dashboard, GardenMap, CCTVMonitor, CropPlanner, Weather, MealPlanner, TipsFeed, Settings
│   │   ├── stores/         # Zustand stores (theme, garden, notifications)
│   │   ├── styles/         # Design tokens, themes, global styles
│   │   ├── utils/          # IPC bridge with mock fallback
│   │   ├── App.tsx         # Root component with HashRouter
│   │   └── main.tsx        # React entry point
│   └── shared/
│       └── types.ts        # Shared TypeScript interfaces and IPC channel types
├── tests/
│   ├── setup.ts            # Vitest setup (mocks for matchMedia, electronAPI, etc.)
│   └── unit/               # Unit tests for components and stores
├── vite.config.ts          # Vite config (renderer build)
├── vitest.config.ts        # Test config
├── tsconfig.json           # TypeScript config (renderer)
├── tsconfig.main.json      # TypeScript config (Electron main)
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
git clone <repository-url>
cd vegetable-garden-tracker
npm install
```

### Development

Start the Vite dev server and Electron concurrently:

```bash
npm run dev
```

This launches:
- Vite dev server on `http://localhost:5173`
- Electron main process loading from the dev server

### Build

Build the renderer and main process for production:

```bash
npm run build
```

Output is written to `dist/renderer/` and `dist/main/`.

### Run Tests

**Unit tests** (Vitest):

```bash
npm test
```

**E2E tests** (Playwright):

```bash
npm run test:e2e
```

**Type check**:

```bash
npm run lint
```

---

## Design System

The app follows a strict design system with CSS custom properties (tokens) for consistent theming:

- **Typography**: Nunito (headings), Inter (body), JetBrains Mono (data)
- **Colors**: Warm earth tones — terracotta primary, sand surfaces, parchment backgrounds
- **Spacing**: 8px base scale (4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px)
- **Radius**: Large squircle corners for a friendly feel (8px–24px)
- **Shadows**: Layered warm shadows with slight warm tint
- **Themes**: Light (earth tones) and Dark (deep soil) with smooth CSS transitions

All styling uses CSS Modules with design tokens — no hardcoded values.

---

## Architecture Highlights

- **Context Isolation**: Electron runs with `contextIsolation: true` and `nodeIntegration: false`. All main↔renderer communication goes through a typed IPC bridge.
- **Mock Fallback**: When running outside Electron (browser dev or tests), a mock API layer provides sensible defaults for all IPC calls.
- **SQLite with WAL**: Local database stored in the user data directory with Write-Ahead Logging for reliability.
- **Zone System**: The 15×20 grid is divided into 5 zones (A–E) with walking paths, matching the physical garden layout.
- **22 Local Crops**: Pre-seeded database includes vegetables native to Hyderabad with Telugu names, companion planting data, and growing tips.
- **10 Telugu Recipes**: Meal planner includes South Indian recipes that reference garden-grown ingredients.

---

## Scripts Reference

| Script | Description |
|--------|------------|
| `npm run dev` | Start dev server + Electron |
| `npm run build` | Production build (renderer + main) |
| `npm test` | Run unit tests with Vitest |
| `npm run test:e2e` | Run E2E tests with Playwright |
| `npm run lint` | TypeScript type check (`tsc --noEmit`) |

---

## Documentation

Comprehensive documentation is available in the `documentation/` folder:

- [Climate & Crops Research](documentation/research/climate-and-crops.md)
- [Garden Layout](documentation/research/garden-layout.md)
- [Tech Research](documentation/research/tech-research.md)
- [Design System](documentation/design/design-system.md)
- [Design Tokens](documentation/design/tokens.md)
- [Component Specs](documentation/design/components.md)
- [Theme Definitions](documentation/design/themes.md)
- [User Flows](documentation/specs/user-flows.md)
- [Task Flows](documentation/specs/task-flows.md)
- [Layout Design](documentation/specs/layout-design.md)
- [UI Design & Micro-interactions](documentation/specs/ui-design.md)
- [Implementation Plan](documentation/implementation/implementation-plan.md)

---

## License

MIT
