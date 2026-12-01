---
name: Modern Retail Blueprint
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#434654'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#737686'
  outline-variant: '#c3c5d7'
  surface-tint: '#1353d8'
  primary: '#003fb1'
  on-primary: '#ffffff'
  primary-container: '#1a56db'
  on-primary-container: '#d4dcff'
  inverse-primary: '#b5c4ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#414863'
  on-tertiary: '#ffffff'
  tertiary-container: '#59607c'
  on-tertiary-container: '#d5dcfd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b5c4ff'
  on-primary-fixed: '#00174d'
  on-primary-fixed-variant: '#003dab'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#bec5e5'
  on-tertiary-fixed: '#131a33'
  on-tertiary-fixed-variant: '#3e4660'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  price-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 32px
    letterSpacing: -0.02em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  badge-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system delivers a contemporary, high-trust electronic commerce experience tailored for a premium Nigerian consumer technology storefront. The aesthetic blends razor-sharp modern consumer electronics clarity with an approachable, frictionless digital shopping experience. 

### Design Philosophy
- **High-Trust Commercial Polish:** Surfaces are hyper-clean, leveraging crisp white product staging cards mounted against cool, airy background slates.
- **Precision Engineered Minimalism:** Functional density prioritizes high-value technical specs, pricing architecture, delivery timelines, and payment security badges without cognitive clutter.
- **Vibrant Accent Energy:** High-contrast conversion anchors—deep royal blue for decisive actions and an electric emerald green for promotional value, savings, and inventory status—provide unambiguous navigational hierarchy.
- **Refined Materiality:** Soft optical radiuses and gossamer-fine ambient shadows replace heavy structural dividers, creating a lightweight, tactile application feel suited for swift mobile purchasing.

## Colors

The palette establishes an authoritative, reliable environment that reinforces customer trust in high-ticket transactions.

### Palette Architecture
- **Primary (`#1A56DB` - Royal Cobalt):** Drives conversion pathways, primary CTA buttons, interactive focus rings, active tab states, and navigational highlights.
- **Secondary (`#10B981` - Emerald Accent):** Reserved strictly for high-conversion utility—discount callouts, savings chips, stock availability signals ("In Stock - Lagos Warehouse"), flash deal flags, and successful payment validations.
- **Tertiary (`#0B132B` - Deep Abyssal Navy):** Serves as an anchor for grounding page elements, most notably the high-density informational footer, mega-menu headers, and contrast tech spec banners.
- **Neutral Primary (`#0F172A` - Slate Charcoal):** Dominant text tone for primary headlines, product titles, and high-emphasis pricing figures.
- **Neutral Secondary (`#334155` - Slate Muted):** Secondary text tone for technical specs, breadcrumbs, unselected metadata, and body narratives.
- **Surface Canvas (`#F8FAFC` - Cool Ice Grey):** The foundational page backdrop canvas providing contrast for white cards.
- **Surface Layer (`#FFFFFF` - Pure White):** Product containers, input fields, navigation bars, dropdown menus, and modal dialogs.

## Typography

The typography leverages **Plus Jakarta Sans** across all hierarchies, delivering an ultra-crisp modern tone with warm, geometric accessibility. 

### Editorial Guidelines
- **Currency Presentation (₦):** Product pricing must always render with standard tabular figures and bold weights (`price-display` or `headline-sm`) to ensure immediate legibility during scanning. The Nigerian Naira symbol must match the font size and baseline of the integers.
- **Headlines:** Dense headline tracking (`-0.02em` to `-0.01em`) ensures tight, editorial tech brand appeal.
- **Product Specifications:** Monolithic technical specs (storage, RAM, chipset) must leverage `body-sm` or `label-sm` with tight vertical metrics to keep comparison tables compact.

## Layout & Spacing

A hybrid 12-column layout handles catalog density across widescreen desktop formats, down-scaling gracefully to single-column streams on mobile screens.

### Grid Rules
- **Desktop (>= 1280px):** 12-column grid, 1280px max-width container centered with `margin` (`2rem`) dynamic outer canvas margins and `1.5rem` (`gutter`) column gaps.
- **Tablet (768px - 1279px):** 8-column grid with `1.5rem` margins and `1rem` column gutters.
- **Mobile (< 768px):** 4-column responsive grid with `1rem` (`margin-mobile`) screen edge margins and `0.75rem` to `1rem` gutters. Product cards flow as 2-column grids on smartphones, collapsing to 1 column only for high-density checkout flows or cart summary blocks.
- **Rhythm:** Spacing follows an absolute 4px/8px incremental rhythm. Product cards standard internal padding is strictly `1rem` (`space-md`) to optimize image real estate.

## Elevation & Depth

Visual hierarchy uses subtle atmospheric separation rather than heavy borders or dark drop-shadows.

### Elevation Levels
- **Level 0 (Flat Ground):** Base page background (`#F8FAFC`).
- **Level 1 (Product Cards & List Tiles):** Surface `#FFFFFF` elevated with a tinted diffuse shadow: `box-shadow: 0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 4px 12px 0 rgba(15, 23, 42, 0.03);` bounded by a faint border `rgba(15, 23, 42, 0.06)`.
- **Level 2 (Hovered Cards & Interactive Dropdowns):** `box-shadow: 0 8px 24px -4px rgba(26, 86, 219, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.05);` accompanied by a micro-translation along the Y-axis (-2px).
- **Level 3 (Sticky Navbars, Mini-Carts, Mobile Bottom Bars):** `box-shadow: 0 12px 32px -4px rgba(11, 19, 43, 0.08);` with a subtle white glass backdrop blur (`backdrop-filter: blur(12px)` at 90% opacity).
- **Level 4 (Modal Dialogs & Express Checkout Sheets):** `box-shadow: 0 24px 48px -12px rgba(11, 19, 43, 0.20);` combined with a background overlay of `rgba(11, 19, 43, 0.6)`.

## Shapes

The design system incorporates generous, friendly curvature to maintain a warm consumer-tech aesthetic.

### Radius Mapping
- **Product Cards & Modal Containers:** 16px (`1rem` / `rounded-lg`) to 24px (`1.5rem` / `rounded-xl`) for main modular units, creating a smooth tablet-like silhouette.
- **Buttons & Input Elements:** 12px to 16px corner radius for effortless touch affordance on mobile devices.
- **Promotional Badges, Pill Tags & Quantity Selectors:** Full capsule radius (9999px) for discount indicators, category pills, and availability pills.
- **Product Gallery Viewports:** 16px radius clipping boundaries with inset subtle inner borders (`inset 0 0 0 1px rgba(0,0,0,0.04)`).

## Components

### Buttons
- **Primary Action (Add to Cart / Buy Now):** Background `#1A56DB`, text `#FFFFFF`, rounded 12px (or pill), `font-weight: 600`. Height: 48px (Mobile: 52px for hit targets). Hover state: `#1546B0` with Level 2 elevation.
- **Secondary / Express Checkout:** Background `#10B981`, text `#FFFFFF` for express instant-checkout or flash buy triggers.
- **Ghost / Outlined:** Border `1.5px solid #E2E8F0`, background transparent, text `#0F172A`. Hover: background `#F1F5F9`.

### Product Cards
- **Structure:** Clean white surface (`#FFFFFF`), 16px border-radius, hairline stroke `rgba(15, 23, 42, 0.06)`, padded with `1rem`.
- **Top Row:** Badges floated top-left (e.g., "-25% OFF" pill in Emerald `#10B981` with white text), wishlist heart floated top-right.
- **Image Staging:** Centered, aspect ratio 1:1, crisp light grey backing or pure transparent asset.
- **Details Section:** Device title clamped to 2 lines (`headline-sm`, `#0F172A`), spec metadata tags in `#64748B`, price tag (`price-display`) with strikethrough original price in `#94A3B8`. Quick "Add" button integrated into the card footer.

### Promotional Chips & Badges
- **Discount Badges:** Background `#ECFDF5`, text `#047857`, border `1px solid #A7F3D0` for subtle inline tags. Full saturation `#10B981` pill with white text for flash banners.
- **Category Filter Chips:** Capsule shapes with border `1px solid #E2E8F0`, background `#FFFFFF`. Active state switches to background `#1A56DB` with white text.

### Form Inputs & Search Bar
- **Search Header:** 48px height, rounded-full or rounded-xl, background `#F1F5F9`, border `1px solid transparent`. Focus state triggers border `1.5px solid #1A56DB`, background `#FFFFFF`, and Level 1 elevation.
- **Checkout Fields:** Clean white fields with `1px solid #CBD5E1`, inset left-aligned icons, rounded-xl (12px), active floating labels in `#1A56DB`.

### Navigation & Header/Footer Shell
- **Header:** Sticky, pure white with soft bottom boundary `1px solid #F1F5F9`. Features integrated location pin ("Deliver to Lagos"), interactive live search with auto-complete previews, and a badge-equipped mini-cart trigger.
- **Footer:** Grounded in `#0B132B` (Deep Navy) with `#94A3B8` secondary copy, `#FFFFFF` headers, newsletter signup with integrated royal blue action, payment security icons (Paystack, Flutterwave, Cards), and official warranty authentication marks.