# Design System — Vegetable Garden Tracker

## Design Philosophy
Warm, cozy, earthy — like tending a garden on a pleasant morning. The design evokes natural materials: terracotta, rich soil, fresh leaves, and warm sunlight. Rounded, friendly shapes invite interaction. The UI feels approachable and nurturing, never clinical.

## Typography

### Font Stack
- **Primary (Headings)**: `'Nunito', sans-serif` — Rounded, friendly, warm
- **Secondary (Body)**: `'Inter', sans-serif` — Clean, highly readable
- **Monospace (Data)**: `'JetBrains Mono', monospace` — For dates, measurements

### Type Scale (1.25 ratio — Major Third)
| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `--font-display` | 32px | 800 | 1.2 | Page titles |
| `--font-h1` | 26px | 700 | 1.25 | Section headers |
| `--font-h2` | 21px | 700 | 1.3 | Subsection headers |
| `--font-h3` | 17px | 600 | 1.35 | Card titles |
| `--font-body-lg` | 16px | 400 | 1.5 | Prominent body text |
| `--font-body` | 14px | 400 | 1.5 | Default body text |
| `--font-body-sm` | 12px | 400 | 1.4 | Secondary text |
| `--font-caption` | 11px | 500 | 1.3 | Labels, captions |
| `--font-overline` | 10px | 700 | 1.2 | Overline text, uppercase |

## Color System

### Palette — Earthy Warm Theme

#### Core Earth Tones
| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `--color-soil` | `#5D4037` | `#8D6E63` | Primary brand / deep accents |
| `--color-terracotta` | `#BF5B21` | `#E07C3E` | Primary action, CTA buttons |
| `--color-clay` | `#D4845A` | `#E8A87C` | Secondary accents |
| `--color-sand` | `#F5E6D3` | `#3E3229` | Surface backgrounds |
| `--color-parchment` | `#FFF8F0` | `#2C2520` | Page background |
| `--color-cream` | `#FFFDF7` | `#1E1A16` | Elevated surface |

#### Botanical Greens
| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `--color-leaf` | `#4CAF50` | `#66BB6A` | Growth, health, success |
| `--color-leaf-dark` | `#2E7D32` | `#81C784` | Active growth indicators |
| `--color-sage` | `#8FBC8F` | `#6B9B6B` | Secondary green, backgrounds |
| `--color-moss` | `#5C7A5C` | `#7DA37D` | Subtle green accents |

#### Status Colors
| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `--color-sun` | `#FFA726` | `#FFB74D` | Warning, needs attention |
| `--color-harvest` | `#FFD54F` | `#FFE082` | Ready to harvest |
| `--color-water` | `#42A5F5` | `#64B5F6` | Watering, irrigation |
| `--color-alert` | `#EF5350` | `#E57373` | Danger, pest alert |

#### Neutrals
| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `--color-text-primary` | `#2C1810` | `#F5E6D3` | Primary text |
| `--color-text-secondary` | `#6D5D53` | `#BFA99A` | Secondary text |
| `--color-text-tertiary` | `#A89585` | `#8A7A6A` | Disabled/placeholder text |
| `--color-border` | `#E0D0C0` | `#4A3F35` | Borders, dividers |
| `--color-border-subtle` | `#EDE3D8` | `#3A312A` | Subtle borders |

### Semantic Color Tokens
| Token | Maps To | Usage |
|-------|---------|-------|
| `--color-primary` | `--color-terracotta` | Primary interactive elements |
| `--color-primary-hover` | Darkened terracotta | Hover state |
| `--color-primary-active` | Further darkened | Active/pressed state |
| `--color-secondary` | `--color-clay` | Secondary actions |
| `--color-success` | `--color-leaf` | Success states |
| `--color-warning` | `--color-sun` | Warning states |
| `--color-danger` | `--color-alert` | Error/danger states |
| `--color-info` | `--color-water` | Informational |
| `--color-surface` | `--color-sand` | Card/surface background |
| `--color-background` | `--color-parchment` | Page background |
| `--color-surface-elevated` | `--color-cream` | Elevated elements (modals, popovers) |

## Spacing Scale (8px base)
| Token | Value | Usage |
|-------|-------|-------|
| `--space-xxs` | 2px | Minimal gaps |
| `--space-xs` | 4px | Tight spacing, icon gaps |
| `--space-sm` | 8px | Default small spacing |
| `--space-md` | 12px | Component internal padding |
| `--space-lg` | 16px | Standard padding |
| `--space-xl` | 24px | Section spacing |
| `--space-2xl` | 32px | Major section gaps |
| `--space-3xl` | 48px | Page-level spacing |
| `--space-4xl` | 64px | Maximum spacing |

## Border Radius (Large, Rounded — Squircle/Superellipse feel)
| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 8px | Small elements (tags, badges) |
| `--radius-md` | 12px | Buttons, inputs |
| `--radius-lg` | 16px | Cards, panels |
| `--radius-xl` | 24px | Large cards, modals |
| `--radius-2xl` | 32px | Feature cards |
| `--radius-full` | 9999px | Circular elements (avatars, dots) |

## Shadows (Warm-toned)
| Token | Light Value | Dark Value |
|-------|-------------|------------|
| `--shadow-sm` | `0 1px 3px rgba(93,64,55,0.08)` | `0 1px 3px rgba(0,0,0,0.3)` |
| `--shadow-md` | `0 4px 12px rgba(93,64,55,0.12)` | `0 4px 12px rgba(0,0,0,0.4)` |
| `--shadow-lg` | `0 8px 24px rgba(93,64,55,0.16)` | `0 8px 24px rgba(0,0,0,0.5)` |
| `--shadow-xl` | `0 16px 48px rgba(93,64,55,0.2)` | `0 16px 48px rgba(0,0,0,0.6)` |
| `--shadow-inner` | `inset 0 2px 4px rgba(93,64,55,0.08)` | `inset 0 2px 4px rgba(0,0,0,0.3)` |

## Transitions
| Token | Value | Usage |
|-------|-------|-------|
| `--transition-fast` | `150ms ease` | Hover, focus states |
| `--transition-normal` | `250ms ease` | Standard animations |
| `--transition-slow` | `400ms ease` | Page transitions, modals |
| `--transition-spring` | `500ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy micro-interactions |

## Z-Index Scale
| Token | Value | Usage |
|-------|-------|-------|
| `--z-base` | 0 | Default |
| `--z-dropdown` | 100 | Dropdowns, popovers |
| `--z-sticky` | 200 | Sticky headers |
| `--z-modal-backdrop` | 300 | Modal backdrop |
| `--z-modal` | 400 | Modals |
| `--z-toast` | 500 | Toast notifications |
| `--z-tooltip` | 600 | Tooltips |

## Breakpoints (Electron window sizes)
| Token | Value | Usage |
|-------|-------|-------|
| `--bp-compact` | 900px | Minimum window size |
| `--bp-standard` | 1200px | Standard layout |
| `--bp-wide` | 1440px | Wide layout |
| `--bp-ultrawide` | 1920px | Full desktop |
