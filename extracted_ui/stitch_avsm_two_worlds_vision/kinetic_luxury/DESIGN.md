---
name: Kinetic Luxury
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#c7c6cd'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#919097'
  outline-variant: '#46464c'
  surface-tint: '#c3c5da'
  primary: '#c3c5da'
  on-primary: '#2c303f'
  primary-container: '#050816'
  on-primary-container: '#75788a'
  inverse-primary: '#5a5e6f'
  secondary: '#f6be39'
  on-secondary: '#402d00'
  secondary-container: '#c59300'
  on-secondary-container: '#433000'
  tertiary: '#ddb7ff'
  on-tertiary: '#490080'
  tertiary-container: '#120026'
  on-tertiary-container: '#a04def'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe1f6'
  primary-fixed-dim: '#c3c5da'
  on-primary-fixed: '#171b2a'
  on-primary-fixed-variant: '#434657'
  secondary-fixed: '#ffdfa0'
  secondary-fixed-dim: '#f6be39'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5c4300'
  tertiary-fixed: '#f0dbff'
  tertiary-fixed-dim: '#ddb7ff'
  on-tertiary-fixed: '#2c0051'
  on-tertiary-fixed-variant: '#6900b3'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-hero:
    fontFamily: Montserrat
    fontSize: 84px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  subhead-lg:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.5'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.7'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Poppins
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-gap: 120px
  component-gap: 32px
---

## Brand & Style

The design system bridges the gap between traditional corporate prestige and high-octane digital entertainment. It is built for a dual-purpose brand identity that commands respect in construction and real estate while evoking excitement in the gaming sector. The aesthetic is defined by "Cinematic Dark Luxury"—a style that uses deep, light-absorbing backgrounds to make vibrant accents and glass textures feel three-dimensional.

The visual language draws from **Glassmorphism** for its structural elements, using semi-transparent layers to suggest depth and high-tech sophistication. This is complemented by **Neon-Futurism**, utilizing targeted glow effects to guide the user's eye toward interactive gaming elements, and **Corporate Minimalism** for data-heavy sections to ensure clarity and professional trust.

## Colors

The palette is anchored by **Deep Black (#050816)**, which serves as the canvas for all interfaces. This is not a flat black, but a rich, atmospheric dark blue-black that enhances the brilliance of the accent colors.

*   **Construction Palette:** Uses a dual-tone gold system. **Premium Gold (#D4A017)** is used for primary branding and headers, while **Construction Gold (#F5B942)** is used for functional UI elements like CTAs and status indicators within the construction vertical.
*   **Gaming Palette:** High-energy **Neon Purple (#A855F7)** and **Electric Blue (#00D4FF)** are reserved for the gaming arena. These should be applied as glow effects and gradients to distinguish entertainment-focused content.
*   **Surface System:** Backgrounds rely on varying levels of transparency rather than solid grays. Containers use white at 5-10% opacity with a heavy backdrop blur to create the signature glass effect.

## Typography

Typography follows a strict hierarchy to balance the loud brand personality with corporate readability. 

**Montserrat** is used for impactful headings; use the ExtraBold weight for hero sections and uppercase styling for "World" labels. **Poppins** serves as the bridge, providing a geometric but friendly feel for subheadings and secondary labels. **Inter** is the workhorse for body copy, chosen for its exceptional legibility on dark backgrounds at 16px and 18px sizes.

To maintain the premium feel, increase the letter spacing on smaller labels (caps) and tighten it on large display headings. Use the Gold secondary color selectively on subheads to draw attention to key sections.

## Layout & Spacing

The layout is built on a **12-column fluid grid** for desktop, transitioning to a **4-column grid** for mobile. The hallmark of this design system is "Generous Breathing Room"—section gaps should never fall below 120px on desktop to allow the cinematic imagery and background gradients to shine.

**Hero Patterns:** Utilize a 50/50 split-screen layout for landing pages where two distinct business units (Construction vs. Gaming) are presented. Each side should have its own environmental lighting (Gold vs. Purple).

**Grid Logic:**
*   **Desktop:** 12 columns | 24px gutter | 80px side margins.
*   **Tablet:** 8 columns | 20px gutter | 40px side margins.
*   **Mobile:** 4 columns | 16px gutter | 20px side margins.

## Elevation & Depth

Depth is not achieved through traditional dropshadows but through **optical layering**. 

1.  **Level 0 (Base):** Deep Black (#050816).
2.  **Level 1 (Cards):** Semi-transparent white (5%) with a 20px Backdrop Blur. Borders are 1px solid white at 12% opacity.
3.  **Level 2 (Interactive):** When hovered, cards gain a 1px colored border (Gold or Purple) and a soft outer glow (20px blur, 30% opacity) in the respective accent color.
4.  **Level 3 (Overlays/Modals):** Darkened backdrop (80% black) with a more opaque glass container (15% white surface) to separate the element from the page context.

Floating elements should use "Luxury Shadows"—extremely large, low-opacity (10-15%) blurs that mimic ambient lighting rather than a direct light source.

## Shapes

The design system uses a signature **24px border radius** for all primary containers, cards, and large buttons. This large radius softens the "brutalist" dark theme, making it feel modern and approachable. 

*   **Primary Containers:** 24px radius.
*   **Inputs/Small Buttons:** 12px radius for a tighter, more functional look.
*   **Icon Backdrops:** Always circular (pill-shaped) to provide a geometric contrast to the rectangular card shapes.
*   **Dividers:** Use gold or purple gradients that fade to transparent at the edges rather than solid lines.

## Components

**Buttons:**
*   *Primary (Construction):* Solid Gold (#D4A017) with black text.
*   *Primary (Gaming):* Purple to Blue gradient with white text and a 10px outer glow.
*   *Ghost:* Transparent background with a 1px white/glass border and 24px corner radius.

**Glassmorphism Division Cards:**
These are the core navigational units. They must feature a 1px border that uses a linear gradient (Top-Left to Bottom-Right) transitioning from the accent color to transparent. Include an icon in the top right and a bottom-aligned "Explore" link with a chevron.

**Premium Statistics Cards:**
Use thin Gold (#D4A017) iconography. The numbers should be in Montserrat Bold. Backgrounds should be the Level 1 Glass surface to allow the main background imagery to subtly peek through.

**Video Gallery Thumbnails:**
Thumbnails must have a dark overlay (40%). The play button is a glass circle with a centered gold triangle, positioned in the dead center of the frame. On hover, the play button scales up by 10%.

**Input Fields:**
Minimalist dark fields. 1px border at 15% white opacity. On focus, the border transitions to a Gold or Purple gradient depending on the page context, with a subtle inner glow.