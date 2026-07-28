---
name: CityTales Narrative System
colors:
  surface: '#fbf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#544340'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#87726f'
  outline-variant: '#dac1bd'
  surface-tint: '#93493b'
  primary: '#904639'
  on-primary: '#ffffff'
  primary-container: '#ae5e50'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb4a6'
  secondary: '#605e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e6e2de'
  on-secondary-container: '#666461'
  tertiary: '#425f76'
  on-tertiary: '#ffffff'
  tertiary-container: '#5a7890'
  on-tertiary-container: '#fcfcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a6'
  on-primary-fixed: '#3c0702'
  on-primary-fixed-variant: '#763226'
  secondary-fixed: '#e6e2de'
  secondary-fixed-dim: '#cac6c2'
  on-secondary-fixed: '#1d1b19'
  on-secondary-fixed-variant: '#484644'
  tertiary-fixed: '#cae6ff'
  tertiary-fixed-dim: '#accae5'
  on-tertiary-fixed: '#001e30'
  on-tertiary-fixed-variant: '#2c4a60'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display-xl:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is rooted in the "Cinematic Editorial" aesthetic, bridging the gap between high-end print journalism and modern digital utility. It targets the discerning traveler who values storytelling, cultural depth, and sophisticated curation.

The style is a blend of **Minimalism** and **Modern Editorial**. It prioritizes expansive white space (the "parchment"), generous margins, and a rigorous typographic hierarchy. Visual interest is driven by high-contrast imagery against soft, warm surfaces rather than heavy UI ornamentation. The emotional response should be one of "curated calm"—evoking the feeling of leafing through a premium travel monograph on a quiet afternoon.

Key visual pillars:
- **Asymmetric Balance:** Intentional use of "dead space" to focus attention on featured narratives.
- **Micro-interactions:** Motion is weighted and intentional, mimicking the slow glide of a camera or the tactile flip of a heavy-stock page.
- **Digital Parchment:** Using layered subtle tints to create depth without relying on artificial textures.

## Colors

The palette is divided into "Narrative" and "Functional" layers.

- **Narrative Palette:** Inspired by the "Golden Hour," the Primary Terracotta (#C06C5D) is used for brand moments, call-to-actions, and highlights. The Cream (#F9F4F0) acts as the global background, providing a softer, more sophisticated alternative to pure white.
- **Functional Palette:** Charcoal (#333333) is the dedicated color for all body text and UI labels to ensure WCAG AA accessibility against cream backgrounds. Dusty Blue (#8BA9C3) serves as a secondary accent for informative states, links, or category tags.
- **Surface Strategy:** Use white (#FFFFFF) only for elevated cards or input fields to create a "lifted" effect against the Cream page background.

## Typography

This design system uses a high-contrast typographic pairing to distinguish between "The Tale" (storytelling) and "The Tool" (navigation).

- **The Narrative Layer (Playfair Display):** Reserved for titles, pull quotes, and section headers. Use the `display-xl` role sparingly for hero sections. Headlines should always use a tighter line height to maintain a dense, "inked" look.
- **The Functional Layer (Inter):** Used for all body copy, interface labels, and data points. Body text uses a generous 1.6 line height to ensure readability in long-form travelogues.
- **Labels:** Small labels (`label-md`, `label-sm`) should be set in uppercase with increased letter spacing to emulate the navigation headers of classic magazines.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. Content is centered within a maximum width of 1280px, but background bleeds and certain editorial images should break the container to create a cinematic "full-bleed" feel.

- **Rhythm:** An 8px base unit governs all internal spacing.
- **Negative Space:** Section gaps are intentionally large (120px on desktop) to allow the eye to rest between stories.
- **Desktop:** 12-column grid with 24px gutters. Use asymmetric column spans (e.g., content spanning columns 3-10) to create editorial interest.
- **Mobile:** 4-column grid with 20px margins. Headlines scale down significantly to ensure they do not wrap awkwardly.

## Elevation & Depth

Depth is achieved through **Tonal Layering** rather than aggressive shadows. This maintains the "flat print" feel of a magazine while providing digital affordances.

- **Level 0 (Base):** Cream (#F9F4F0) background.
- **Level 1 (Cards/Floating):** Pure White (#FFFFFF) surfaces with an extremely soft, diffused shadow (15% opacity Charcoal, 30px blur, 4px Y-offset).
- **Interactive States:** On hover, elements should not "rise" much. Instead, use a subtle increase in shadow spread or a slight color shift in the Terracotta accents.
- **Overlays:** Use a 40% blur on the background for modals or menus to create a frosted-glass effect that keeps the "Golden Hour" colors visible underneath.

## Shapes

The shape language is refined and organic. We avoid sharp, aggressive corners to maintain the "approachable luxury" feel, but avoid full pill shapes which can feel too "tech-startup."

- **Standard Elements:** 0.5rem (8px) for buttons, small cards, and input fields.
- **Editorial Images:** 1rem (16px) or 1.5rem (24px) for featured story cards to emphasize their importance and provide a softer frame for photography.
- **Interactive Icons:** Should be housed in subtle circular or rounded-square containers with consistent padding.

## Components

- **Buttons:** Primary buttons use a solid Terracotta fill with white text. Secondary buttons use a Charcoal outline with no fill. Always use `label-md` for button text to ensure visibility.
- **Cards:** Narrative cards feature full-bleed imagery with a text overlay at the bottom or a clean white area below. Shadows are minimal; use a 1px Charcoal border at 5% opacity to define the edge if the image is light.
- **Input Fields:** Minimalist style. No background fill (transparent), a bottom-border only in Charcoal (20% opacity), transitioning to a full 1px Terracotta border on focus.
- **Chips/Tags:** Used for travel categories (e.g., "Architecture," "Dining"). Use the Dusty Blue palette with a 10% opacity background and 100% opacity text.
- **Lists:** Clean, underlined entries with generous vertical padding (24px). Use Playfair Display for the list item title and Inter for the metadata.
- **Navigation:** A persistent, centered top-bar using the Cream background. Links should be in `label-sm` with a subtle Terracotta underline appearing on hover.