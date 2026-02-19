# Design Tokens — CSS Custom Properties

## Token File: `tokens.css`

```css
:root {
  /* ============================================
     TYPOGRAPHY
     ============================================ */
  --font-family-primary: 'Nunito', sans-serif;
  --font-family-secondary: 'Inter', sans-serif;
  --font-family-mono: 'JetBrains Mono', monospace;

  /* Font Sizes */
  --font-size-display: 32px;
  --font-size-h1: 26px;
  --font-size-h2: 21px;
  --font-size-h3: 17px;
  --font-size-body-lg: 16px;
  --font-size-body: 14px;
  --font-size-body-sm: 12px;
  --font-size-caption: 11px;
  --font-size-overline: 10px;

  /* Font Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;

  /* Line Heights */
  --line-height-tight: 1.2;
  --line-height-snug: 1.25;
  --line-height-normal: 1.35;
  --line-height-relaxed: 1.5;

  /* ============================================
     SPACING
     ============================================ */
  --space-xxs: 2px;
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 12px;
  --space-lg: 16px;
  --space-xl: 24px;
  --space-2xl: 32px;
  --space-3xl: 48px;
  --space-4xl: 64px;

  /* ============================================
     BORDER RADIUS (Friendly Squircles)
     ============================================ */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-2xl: 32px;
  --radius-full: 9999px;

  /* ============================================
     TRANSITIONS
     ============================================ */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  --transition-slow: 400ms ease;
  --transition-spring: 500ms cubic-bezier(0.34, 1.56, 0.64, 1);

  /* ============================================
     Z-INDEX
     ============================================ */
  --z-base: 0;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal-backdrop: 300;
  --z-modal: 400;
  --z-toast: 500;
  --z-tooltip: 600;

  /* ============================================
     LAYOUT
     ============================================ */
  --sidebar-width: 260px;
  --header-height: 56px;
  --content-max-width: 1400px;
  --garden-grid-cell-size: 48px;
}
```

## Token File: `theme-light.css`

```css
[data-theme='light'],
:root {
  /* ============================================
     CORE EARTH TONES
     ============================================ */
  --color-soil: #5D4037;
  --color-terracotta: #BF5B21;
  --color-terracotta-hover: #A84E1C;
  --color-terracotta-active: #8F4218;
  --color-clay: #D4845A;
  --color-sand: #F5E6D3;
  --color-parchment: #FFF8F0;
  --color-cream: #FFFDF7;

  /* ============================================
     BOTANICAL GREENS
     ============================================ */
  --color-leaf: #4CAF50;
  --color-leaf-dark: #2E7D32;
  --color-sage: #8FBC8F;
  --color-moss: #5C7A5C;

  /* ============================================
     STATUS COLORS
     ============================================ */
  --color-sun: #FFA726;
  --color-harvest: #FFD54F;
  --color-water: #42A5F5;
  --color-alert: #EF5350;

  /* ============================================
     SEMANTIC COLORS
     ============================================ */
  --color-primary: var(--color-terracotta);
  --color-primary-hover: var(--color-terracotta-hover);
  --color-primary-active: var(--color-terracotta-active);
  --color-secondary: var(--color-clay);
  --color-success: var(--color-leaf);
  --color-warning: var(--color-sun);
  --color-danger: var(--color-alert);
  --color-info: var(--color-water);

  /* ============================================
     SURFACE & BACKGROUND
     ============================================ */
  --color-background: var(--color-parchment);
  --color-surface: var(--color-sand);
  --color-surface-elevated: var(--color-cream);
  --color-surface-hover: #EDE3D8;
  --color-surface-active: #E0D0C0;

  /* ============================================
     TEXT
     ============================================ */
  --color-text-primary: #2C1810;
  --color-text-secondary: #6D5D53;
  --color-text-tertiary: #A89585;
  --color-text-inverse: #FFFDF7;
  --color-text-on-primary: #FFFFFF;

  /* ============================================
     BORDERS
     ============================================ */
  --color-border: #E0D0C0;
  --color-border-subtle: #EDE3D8;
  --color-border-strong: #C4B0A0;

  /* ============================================
     SHADOWS (Warm-toned)
     ============================================ */
  --shadow-sm: 0 1px 3px rgba(93,64,55,0.08);
  --shadow-md: 0 4px 12px rgba(93,64,55,0.12);
  --shadow-lg: 0 8px 24px rgba(93,64,55,0.16);
  --shadow-xl: 0 16px 48px rgba(93,64,55,0.2);
  --shadow-inner: inset 0 2px 4px rgba(93,64,55,0.08);

  /* ============================================
     GARDEN ZONE COLORS
     ============================================ */
  --zone-a-bg: #E8F5E9;   /* Trellis - light green */
  --zone-a-border: #A5D6A7;
  --zone-b-bg: #FFF3E0;   /* Fruiting - light orange */
  --zone-b-border: #FFCC80;
  --zone-c-bg: #F1F8E9;   /* Leafy - light lime */
  --zone-c-border: #C5E1A5;
  --zone-d-bg: #EFEBE9;   /* Root - light brown */
  --zone-d-border: #BCAAA4;
  --zone-e-bg: #FCE4EC;   /* Perennial - light pink */
  --zone-e-border: #F48FB1;
  --zone-path: #D7CCC8;   /* Path */
}
```

## Token File: `theme-dark.css`

```css
[data-theme='dark'] {
  /* ============================================
     CORE EARTH TONES
     ============================================ */
  --color-soil: #8D6E63;
  --color-terracotta: #E07C3E;
  --color-terracotta-hover: #E8925A;
  --color-terracotta-active: #F0A876;
  --color-clay: #E8A87C;
  --color-sand: #3E3229;
  --color-parchment: #2C2520;
  --color-cream: #1E1A16;

  /* ============================================
     BOTANICAL GREENS
     ============================================ */
  --color-leaf: #66BB6A;
  --color-leaf-dark: #81C784;
  --color-sage: #6B9B6B;
  --color-moss: #7DA37D;

  /* ============================================
     STATUS COLORS
     ============================================ */
  --color-sun: #FFB74D;
  --color-harvest: #FFE082;
  --color-water: #64B5F6;
  --color-alert: #E57373;

  /* ============================================
     SURFACE & BACKGROUND
     ============================================ */
  --color-background: var(--color-parchment);
  --color-surface: var(--color-sand);
  --color-surface-elevated: #352E28;
  --color-surface-hover: #4A3F35;
  --color-surface-active: #5A4F45;

  /* ============================================
     TEXT
     ============================================ */
  --color-text-primary: #F5E6D3;
  --color-text-secondary: #BFA99A;
  --color-text-tertiary: #8A7A6A;
  --color-text-inverse: #2C1810;
  --color-text-on-primary: #FFFFFF;

  /* ============================================
     BORDERS
     ============================================ */
  --color-border: #4A3F35;
  --color-border-subtle: #3A312A;
  --color-border-strong: #6A5F55;

  /* ============================================
     SHADOWS
     ============================================ */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.3);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.4);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.5);
  --shadow-xl: 0 16px 48px rgba(0,0,0,0.6);
  --shadow-inner: inset 0 2px 4px rgba(0,0,0,0.3);

  /* ============================================
     GARDEN ZONE COLORS
     ============================================ */
  --zone-a-bg: #1B3D1E;
  --zone-a-border: #2E6B32;
  --zone-b-bg: #3D2A1B;
  --zone-b-border: #6B4E2E;
  --zone-c-bg: #2A3D1B;
  --zone-c-border: #4E6B2E;
  --zone-d-bg: #3D3129;
  --zone-d-border: #6B5D52;
  --zone-e-bg: #3D1B2A;
  --zone-e-border: #6B2E4E;
  --zone-path: #3A3530;
}
```
