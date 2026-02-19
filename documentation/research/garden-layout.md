# Garden Layout Research — 15ft × 20ft Plot

## Physical Dimensions
- **Total Plot**: 15 ft (width) × 20 ft (length) = 300 sq ft
- **Orientation**: Assumed North-South aligned (20ft side running N-S) for optimal sun exposure
- **Grid System**: Divide into 1ft × 1ft grid cells for precise tracking (300 cells total)

## Recommended Layout Design

### Zone-Based Layout

```
NORTH (20ft side)
┌──────────────────────────────────────────────────────────┐
│  ZONE A: Trellis Zone (Climbing Vegetables)              │
│  15ft × 4ft = 60 sq ft                                   │
│  [Bottle Gourd] [Ridge Gourd] [Snake Gourd] [Bitter Gourd]│
│  Vertical trellis against north wall/fence (6ft tall)     │
├──────────────────────────────────────────────────────────┤
│                    Path (1.5ft wide)                       │
├──────────────────────────────────────────────────────────┤
│  ZONE B: Fruiting Vegetables                              │
│  15ft × 4ft = 60 sq ft                                   │
│  [Tomato] [Brinjal] [Okra] [Chili] [Cluster Beans]       │
│  Raised beds, staked where needed                         │
├──────────────────────────────────────────────────────────┤
│                    Path (1.5ft wide)                       │
├──────────────────────────────────────────────────────────┤
│  ZONE C: Leafy Greens & Herbs                            │
│  15ft × 4ft = 60 sq ft                                   │
│  [Spinach][Amaranth][Fenugreek][Coriander][Gongura][Mint]│
│  Dense planting, succession sowing every 2-3 weeks        │
├──────────────────────────────────────────────────────────┤
│                    Path (1.5ft wide)                       │
├──────────────────────────────────────────────────────────┤
│  ZONE D: Root Vegetables                                  │
│  15ft × 3ft = 45 sq ft                                   │
│  [Radish] [Carrot] [Onion] [Garlic]                      │
│  Deep loose soil beds                                     │
├──────────────────────────────────────────────────────────┤
│  ZONE E: Perennials & Border (Edges)                     │
│  Border strips: Curry leaves, Tulsi, Lemongrass, Marigold│
│  15ft × 1.5ft = 22.5 sq ft                               │
└──────────────────────────────────────────────────────────┘
SOUTH
```

### Space Allocation Summary

| Zone | Purpose | Dimensions | Area (sq ft) | % of Total |
|------|---------|-----------|-------------|------------|
| A | Trellis / Climbers | 15×4 | 60 | 20% |
| B | Fruiting Vegetables | 15×4 | 60 | 20% |
| C | Leafy Greens & Herbs | 15×4 | 60 | 20% |
| D | Root Vegetables | 15×3 | 45 | 15% |
| E | Perennials & Border | Border strips | 22.5 | 7.5% |
| — | Paths (3 paths) | 15×1.5 × 3 | 67.5 | 22.5% |
| | **Total** | | **315** → capped at **300** | |

*Note: Adjusted paths to 1.25ft to fit within 300 sq ft.*

### Revised Dimensions (Fitting 300 sq ft)

| Zone | Length | Width | Area |
|------|--------|-------|------|
| E-North Border | 15 | 0.75 | 11.25 |
| A - Trellis | 15 | 4 | 60 |
| Path 1 | 15 | 1.25 | 18.75 |
| B - Fruiting | 15 | 4 | 60 |
| Path 2 | 15 | 1.25 | 18.75 |
| C - Leafy | 15 | 3.5 | 52.5 |
| Path 3 | 15 | 1.25 | 18.75 |
| D - Root | 15 | 3 | 45 |
| E-South Border | 15 | 1 | 15 |
| **Total** | | **20** | **300** |

## App Grid Representation

### Digital Grid Model
- **Grid**: 15 columns × 20 rows (1ft × 1ft cells)
- Each cell stores:
  - Zone assignment (A/B/C/D/E/Path)
  - Crop planted (if any)
  - Planting date
  - Expected harvest date
  - Current growth stage
  - Health status
  - Last watered date/time

### Cell States
1. **Empty** — No crop, available for planting
2. **Planted** — Seed/seedling placed, pre-germination
3. **Sprouting** — Germinated, first leaves visible
4. **Growing** — Active vegetative growth
5. **Flowering** — Producing flowers (for fruiting vegetables)
6. **Fruiting** — Producing vegetables
7. **Ready to Harvest** — Mature, should be picked
8. **Harvested** — Recently cleared, resting soil
9. **Fallow** — Resting period between crops

### Visual Representation Requirements
- Top-down 2D view of the entire plot
- Color-coded by zone
- Crop icons/images per cell
- Growth stage indicator (progress ring or colored border)
- Interactive: click cell to view details, plant, harvest
- Minimap/overview always visible
- Compass rose showing N/S/E/W orientation

## Companion Planting Matrix (for this garden)

| Crop | Good Companions | Bad Companions |
|------|----------------|----------------|
| Tomato | Basil, Carrot, Spinach, Marigold | Brinjal (same family), Fennel |
| Brinjal | Beans, Spinach, Marigold | Tomato (alternate rows OK) |
| Okra | Amaranth, Radish | — |
| Chili | Tomato, Carrot, Onion | Beans |
| Ridge Gourd | Radish, Beans | — |
| Spinach | Tomato, Brinjal, Radish | — |
| Radish | Spinach, Carrot, Peas | — |
| Marigold | Everything (pest deterrent) | — |

## Irrigation Layout
- **Main water source**: South-west corner
- **Drip line**: Run along each zone, perpendicular to 15ft width
- **Timer-based**: Morning 6AM, Evening 6PM (configurable)
- **Zone-based control**: Different water schedules per zone
