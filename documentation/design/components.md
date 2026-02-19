# Component Library — Design System Components

## Component Catalog

All components use design tokens exclusively. No hardcoded styles ever.

---

## 1. Button

### Variants
| Variant | Background | Text | Border | Usage |
|---------|-----------|------|--------|-------|
| Primary | `--color-primary` | `--color-text-on-primary` | none | Main CTA |
| Secondary | transparent | `--color-primary` | `--color-primary` | Secondary actions |
| Ghost | transparent | `--color-text-secondary` | none | Tertiary actions |
| Danger | `--color-danger` | `--color-text-on-primary` | none | Destructive actions |
| Success | `--color-success` | `--color-text-on-primary` | none | Positive confirmations |

### Sizes
| Size | Height | Padding | Font | Radius |
|------|--------|---------|------|--------|
| Small | 32px | `--space-sm` `--space-md` | `--font-size-body-sm` | `--radius-md` |
| Medium | 40px | `--space-md` `--space-lg` | `--font-size-body` | `--radius-md` |
| Large | 48px | `--space-lg` `--space-xl` | `--font-size-body-lg` | `--radius-lg` |

### States
- Default, Hover (scale 1.02, shadow-md), Active (scale 0.98), Focus (ring), Disabled (opacity 0.5), Loading (spinner)

### Props
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size: 'sm' | 'md' | 'lg';
  icon?: string; // FontAwesome icon name
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}
```

---

## 2. Card

### Variants
| Variant | Background | Shadow | Border |
|---------|-----------|--------|--------|
| Default | `--color-surface` | `--shadow-sm` | `--color-border-subtle` |
| Elevated | `--color-surface-elevated` | `--shadow-md` | none |
| Interactive | `--color-surface` | `--shadow-sm` → `--shadow-md` on hover | `--color-border-subtle` |
| Zone-A | `--zone-a-bg` | `--shadow-sm` | `--zone-a-border` |
| Zone-B | `--zone-b-bg` | `--shadow-sm` | `--zone-b-border` |
| Zone-C | `--zone-c-bg` | `--shadow-sm` | `--zone-c-border` |
| Zone-D | `--zone-d-bg` | `--shadow-sm` | `--zone-d-border` |

### Props
```typescript
interface CardProps {
  variant?: 'default' | 'elevated' | 'interactive';
  zone?: 'a' | 'b' | 'c' | 'd' | 'e';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
}
```

---

## 3. Badge / Tag

### Variants
| Variant | Background | Text |
|---------|-----------|------|
| Default | `--color-surface-hover` | `--color-text-secondary` |
| Success | `--color-success` at 15% | `--color-leaf-dark` |
| Warning | `--color-warning` at 15% | `--color-soil` |
| Danger | `--color-danger` at 15% | `--color-alert` |
| Info | `--color-info` at 15% | `--color-water` |
| Harvest | `--color-harvest` at 20% | `--color-soil` |

Height: 24px, Radius: `--radius-full`, Padding: `--space-xs` `--space-sm`

### Props
```typescript
interface BadgeProps {
  variant: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'harvest';
  size?: 'sm' | 'md';
  dot?: boolean; // Show colored dot before text
  children: React.ReactNode;
}
```

---

## 4. Input / Text Field

### Structure
- Label (above), Input field, Helper text (below), Error message

### Props
```typescript
interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'number' | 'date' | 'search';
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  icon?: string; // FontAwesome icon
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
```

Height: 40px (md), Radius: `--radius-md`, Border: `--color-border`, Focus: `--color-primary` ring

---

## 5. Select / Dropdown

### Props
```typescript
interface SelectProps {
  label?: string;
  options: { value: string; label: string; icon?: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
}
```

---

## 6. Toggle / Switch

For theme switching and feature toggles.

### Sizes
| Size | Track W × H | Thumb Size |
|------|-------------|------------|
| Small | 36×20 | 16px |
| Medium | 44×24 | 20px |

### Props
```typescript
interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
}
```

---

## 7. Progress Ring / Bar

For growth stage tracking.

### Variants
- **Ring**: Circular progress indicator (used in garden cells)
- **Bar**: Horizontal progress bar

### Props
```typescript
interface ProgressProps {
  value: number; // 0-100
  variant?: 'ring' | 'bar';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  showLabel?: boolean;
  label?: string;
}
```

---

## 8. Avatar / Crop Icon

Circular/rounded icon for representing vegetables.

### Props
```typescript
interface CropIconProps {
  crop: string; // crop identifier
  size?: 'sm' | 'md' | 'lg' | 'xl';
  state?: 'empty' | 'planted' | 'sprouting' | 'growing' | 'flowering' | 'fruiting' | 'harvest-ready' | 'harvested';
  showProgress?: boolean;
}
```

---

## 9. Navigation / Sidebar

### Structure
```
┌─────────────────┐
│ 🌱 App Logo     │
│                  │
│ ▸ Dashboard      │
│ ▸ Garden Map     │
│ ▸ CCTV Monitor   │
│ ▸ Crop Planner   │
│ ▸ Weather        │
│ ▸ Meal Planner   │
│ ▸ Tips & Feed    │
│                  │
│ ─────────────── │
│ ⚙ Settings      │
│ 🌓 Theme Toggle  │
└─────────────────┘
```

### Props
```typescript
interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  collapsed?: boolean;
}

interface NavItem {
  id: string;
  label: string;
  icon: string;
  route: string;
  badge?: number;
}
```

---

## 10. Modal / Dialog

### Sizes
| Size | Width | Usage |
|------|-------|-------|
| Small | 400px | Confirmations |
| Medium | 560px | Forms |
| Large | 720px | Detailed views |

### Props
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  footer?: React.ReactNode;
}
```

Radius: `--radius-xl`, Backdrop: rgba overlay, Animation: scale + fade

---

## 11. Toast / Notification

### Positions: top-right (default)

### Variants
| Variant | Icon | Color |
|---------|------|-------|
| Success | fa-check-circle | `--color-success` |
| Warning | fa-exclamation-triangle | `--color-warning` |
| Error | fa-times-circle | `--color-danger` |
| Info | fa-info-circle | `--color-info` |

### Props
```typescript
interface ToastProps {
  message: string;
  variant: 'success' | 'warning' | 'error' | 'info';
  duration?: number; // ms, default 5000
  action?: { label: string; onClick: () => void };
}
```

---

## 12. Weather Widget

### Props
```typescript
interface WeatherWidgetProps {
  current: {
    temp: number;
    humidity: number;
    condition: string;
    icon: string;
  };
  forecast: Array<{
    date: string;
    high: number;
    low: number;
    condition: string;
    icon: string;
    rainChance: number;
  }>;
  alerts?: string[];
}
```

---

## 13. Garden Grid Cell

The core interactive element in the garden map.

### Visual States
| State | Background | Border | Icon | Extra |
|-------|-----------|--------|------|-------|
| Empty | Zone color at 50% | Dashed zone border | Plus icon | Dashed border |
| Planted | Zone color | Zone border | Seed icon | — |
| Sprouting | Zone color | Green tint | Sprout icon | Small progress ring |
| Growing | Zone color | Green border | Leaf icon | Progress ring |
| Flowering | Zone color | Yellow tint | Flower icon | Progress ring |
| Fruiting | Zone color | Orange tint | Vegetable icon | Large progress ring |
| Harvest Ready | Pulsing harvest bg | Gold border | Harvest icon | Pulse animation |
| Harvested | Muted zone color | Muted border | Check icon | Strikethrough |

### Props
```typescript
interface GardenCellProps {
  row: number;
  col: number;
  zone: 'a' | 'b' | 'c' | 'd' | 'e' | 'path';
  crop?: CropPlanting;
  isSelected?: boolean;
  onClick: (row: number, col: number) => void;
  onContextMenu?: (row: number, col: number) => void;
}
```

---

## 14. Crop Detail Panel

Slide-out panel showing detailed crop info when a garden cell is selected.

### Sections
1. Crop header (icon, name, Telugu name)
2. Growth progress timeline
3. Key dates (planted, expected harvest)
4. Watering log
5. Health status
6. Tips for this crop
7. Actions (water, harvest, remove)

---

## 15. Feed Card

For tips, articles, and video suggestions.

### Props
```typescript
interface FeedCardProps {
  type: 'article' | 'video' | 'tip';
  title: string;
  description: string;
  thumbnail?: string;
  source?: string;
  url?: string;
  tags: string[];
  relevantCrops: string[];
}
```

---

## 16. Meal Plan Card

### Props
```typescript
interface MealPlanCardProps {
  day: string;
  meals: {
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    name: string;
    ingredients: Array<{
      name: string;
      fromGarden: boolean;
      available: boolean;
    }>;
    recipeUrl?: string;
  }[];
}
```
