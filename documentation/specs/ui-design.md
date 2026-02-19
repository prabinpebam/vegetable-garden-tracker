# UI Design & Micro-Interactions Specification

## Naming Convention
App name: **Maa Thota** (మా తోట) — "Our Garden" in Telugu

---

## Micro-Interactions Catalog

### MI-1: Garden Cell Hover
- **Trigger**: Mouse enters garden grid cell
- **Animation**: 
  - Scale: 1.0 → 1.05 (spring easing, 200ms)
  - Shadow: `--shadow-sm` → `--shadow-md`
  - Border: opacity 0.5 → 1.0
  - Crop icon: subtle bounce (translateY -2px)
- **Purpose**: Indicates interactivity

### MI-2: Garden Cell Selection
- **Trigger**: Click on garden cell
- **Animation**:
  - Selected ring: scale from 0.8 → 1.0 with spring easing
  - Ring color: `--color-primary` at 30% opacity, pulsing to 20%
  - Detail panel: slide from right (translateX 100% → 0, 300ms ease-out)
  - Other cells: dim to 70% opacity
- **Purpose**: Focus attention on selected crop

### MI-3: Planting Animation
- **Trigger**: User confirms planting a crop
- **Animation sequence** (500ms total):
  1. Seed icon drops from above (translateY -20px → 0, bounce)
  2. Small "poof" particle effect (earth/soil colored circles)
  3. Cell border flashes green once
  4. Progress ring appears at 0%
- **Purpose**: Satisfying feedback for planting action

### MI-4: Harvest Animation
- **Trigger**: User confirms harvest
- **Animation sequence** (600ms total):
  1. Crop icon scales up slightly (1.0 → 1.2)
  2. Icon lifts and fades (translateY 0 → -30px, opacity 1 → 0)
  3. Confetti-like particles (small vegetable colored dots)
  4. Cell transitions to "harvested" state (checkmark fades in)
- **Purpose**: Celebration and accomplishment feeling

### MI-5: Watering Animation
- **Trigger**: User logs watering for a zone/crop
- **Animation** (400ms):
  1. Water drop icon pulses at clicked cell
  2. Ripple effect spreading outward from cell (blue-tinted)
  3. "Last watered" timestamp fades in with slide-up
- **Purpose**: Visual confirmation of watering

### MI-6: Growth Stage Transition
- **Trigger**: Crop reaches next growth stage
- **Animation** (passive, on app load when stage changed):
  1. Glow pulse on cell (green glow 0% → 20% → 0%, 2 cycles)
  2. Icon morphs from old to new stage (crossfade, 500ms)
  3. Progress ring animates to new percentage
  4. Toast notification slides in
- **Purpose**: Celebrate growth milestones

### MI-7: Harvest-Ready Pulse
- **Trigger**: Crop reaches maturity
- **Animation** (continuous, subtle):
  1. Cell background: gold pulse (opacity oscillates 0.1 → 0.2, 2s cycle)
  2. Border: gold color, slight glow
  3. Crop icon: gentle bounce (translateY 0 → -3px → 0, 3s cycle)
- **Purpose**: Draw attention to actionable state

### MI-8: Theme Toggle
- **Trigger**: Click theme toggle switch
- **Animation** (350ms):
  1. Toggle thumb slides (spring easing)
  2. Icon morphs: sun → moon (or reverse)
  3. All surface colors transition smoothly (250ms ease, via CSS)
  4. Sidebar and content areas transition simultaneously
- **Purpose**: Smooth, delightful theme change

### MI-9: Sidebar Navigation
- **Trigger**: Click nav item
- **Animation**:
  1. Active indicator slides from previous to new item (shared layout animation, 250ms spring)
  2. Page content: crossfade (150ms fade out, 150ms fade in)
  3. New page may have staggered element entrance (items animate in with 50ms stagger)
- **Purpose**: Smooth, connected navigation

### MI-10: Card Entrance (Page Load Stagger)
- **Trigger**: Page loads with multiple cards
- **Animation**:
  1. Cards start: opacity 0, translateY 10px
  2. Stagger in: each card 50ms after previous
  3. Duration: 300ms ease-out per card
- **Purpose**: Polished page load, prevents visual dump

### MI-11: Toast Notification
- **Trigger**: Action completed, alert triggered
- **Animation**:
  1. Enter: slide from right (translateX 100% → 0, 300ms spring)
  2. Stay: 5 seconds (configurable)
  3. Exit: fade + slide right (200ms ease-in)
  4. Stack: new toasts push old ones down
- **Purpose**: Non-intrusive feedback

### MI-12: Weather Alert Banner
- **Trigger**: Weather alert received
- **Animation**:
  1. Banner slides down from top (translateY -100% → 0, 400ms ease-out)
  2. Attention pulse: border flashes 2× (for warnings/danger)
  3. Dismiss: slides up and fades (300ms)
- **Purpose**: Important but non-blocking alert

### MI-13: Progress Ring Animation
- **Trigger**: Growth progress updates
- **Animation**:
  - Ring stroke animates from old value to new (stroke-dasharray transition)
  - Duration: 800ms ease-in-out
  - Color transitions through stages (green → yellow → orange → gold)
- **Purpose**: Visual progress tracking

### MI-14: Button Press
- **Trigger**: User clicks button
- **Animation**:
  - Hover: scale 1.0 → 1.02, shadow increase (150ms)
  - Active/Press: scale 1.02 → 0.98 (100ms spring)
  - Release: scale 0.98 → 1.0 (200ms spring)
- **Purpose**: Tactile-feeling feedback

### MI-15: Modal Open/Close
- **Trigger**: Modal opens/closes
- **Animation**:
  - Open: backdrop fades in (200ms), modal scales 0.95 → 1.0 + fades in (300ms spring)
  - Close: modal scales 1.0 → 0.95 + fades out (200ms), backdrop fades (150ms)
- **Purpose**: Focus shift, spatial context

---

## Animation Library
All micro-interactions implemented via **Framer Motion** for React:
- `motion.div` for layout animations
- `AnimatePresence` for enter/exit
- `useSpring` for bouncy physics
- `layout` prop for shared layout animations (sidebar indicator)
- `variants` for orchestrated sequences (planting, harvesting)

## Performance Rules
1. Only animate `transform` and `opacity` (GPU-accelerated)
2. No layout-triggering animations (width, height, top, left)
3. Use `will-change: transform` on animated elements
4. Disable animations if `prefers-reduced-motion` is set
5. Max 3 simultaneous animations on screen
6. Garden grid cells: use CSS transitions (not Framer Motion) for hover — performance at 300 cells
