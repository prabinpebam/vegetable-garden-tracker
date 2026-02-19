# Theme Specification — Light & Dark

## Theme Switching Mechanism

### CSS Custom Property Approach
- Themes implemented via `data-theme` attribute on `<html>` element
- `[data-theme='light']` and `[data-theme='dark']` selectors
- OS preference detected via `prefers-color-scheme` media query
- User preference stored in SQLite and localStorage
- Theme switch: instant (no flash) — properties swap, no re-render

### Implementation
```typescript
// Theme store (Zustand)
interface ThemeStore {
  theme: 'light' | 'dark' | 'system';
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}
```

### Transition on Theme Switch
```css
/* Applied during theme transition only */
.theme-transitioning * {
  transition: background-color var(--transition-normal),
              color var(--transition-normal),
              border-color var(--transition-normal),
              box-shadow var(--transition-normal) !important;
}
```

## Light Theme — "Sunny Garden"
- Warm off-white backgrounds (parchment, cream)
- Rich earthy text colors (deep brown)
- Terracotta accents
- Warm-toned shadows (brown-tinted)
- High contrast for readability

## Dark Theme — "Moonlit Garden"  
- Deep warm browns/charcoals (not pure black)
- Light sandy/warm text colors
- Brighter terracotta/clay accents (lighter for visibility)
- Dark cool shadows
- Botanical greens slightly lighter for visibility
- Zone colors are darkened/muted versions of light theme

## Theme Contrast Requirements
- All text meets WCAG AA contrast ratio (4.5:1 minimum)
- Interactive elements meet 3:1 contrast against background
- Focus indicators visible in both themes

## Visual Comparison

### Dashboard Card (Light vs Dark)
| Property | Light | Dark |
|----------|-------|------|
| Card BG | `#F5E6D3` (sand) | `#3E3229` (dark sand) |
| Card Border | `#EDE3D8` | `#3A312A` |
| Card Shadow | warm brown 12% | black 40% |
| Title Text | `#2C1810` | `#F5E6D3` |
| Body Text | `#6D5D53` | `#BFA99A` |
| Icon Color | `#BF5B21` | `#E07C3E` |

### Garden Grid Cell (Light vs Dark)
| Property | Light | Dark |
|----------|-------|------|
| Zone A BG | `#E8F5E9` | `#1B3D1E` |
| Zone B BG | `#FFF3E0` | `#3D2A1B` |
| Cell Border | Zone border color | Darker zone border |
| Growth Ring | Standard color | Slightly brighter |
| Selected Glow | Primary with 20% opacity | Primary with 30% opacity |
