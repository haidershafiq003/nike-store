# Design Brief

## Concept
Premium Nike Store About Page — luxury sporty minimalism with high-contrast black/white/grey palette and vibrant red accents for CTAs. Bold, geometric typography (Space Grotesk display) paired with clean DM Sans body copy. Emphasis on professional product imagery, tight spacing, minimal radius, and premium shadows.

## Tone
Confident, performance-driven, aspirational. "Just Do It" energy through decisive typography and composition, not decoration.

## Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| Background | `0.99 0 0` | Pure white, luxury backdrop |
| Foreground | `0.15 0 0` | Deep black, dominant text |
| Primary | `0.15 0 0` | Black buttons, links, accents |
| Accent | `0.55 0.22 25` | Vibrant red CTA highlights |
| Muted | `0.88 0 0` | Subtle dividers, secondary text |
| Border | `0.92 0 0` | Light grey borders, hairlines |

## Typography

| Scale | Font | Size | Use |
|-------|------|------|-----|
| Hero | Space Grotesk Bold | 5xl–7xl | Main heading, impact text |
| Section Title | Space Grotesk Bold | 3xl–5xl | Section headings |
| Body | DM Sans Regular | base–lg | Paragraphs, UI copy |
| Label | DM Sans Semibold | xs–sm | Feature titles, metadata |
| Mono | Geist Mono | sm | Code, technical text |

## Structural Zones

| Zone | Background | Treatment | Purpose |
|------|------------|-----------|---------|
| Navbar | White `bg-card` | Border-bottom, sticky | Navigation, logo, CTA button |
| Hero | Full-bleed image | Overlay gradient, centered text | Immediate impact, scroll cue |
| Content | White `bg-background` | Clean grid layout | Product cards, About section |
| Features | Light grey `bg-muted/5` | Minimal elevation | 4 feature cards with icons |
| Stats | Black `bg-primary` | White text, centered | Counter animations |
| Newsletter | Dark `bg-primary` | White text, form input | Email signup CTA |
| Footer | White `bg-card` | Border-top, minimal | Links, copyright, social |

## Component Patterns

- **Buttons**: Primary (black bg), Accent (red bg), Outline (border only) — all with hover scale and opacity shift
- **Cards**: Elevation on hover, tight padding (p-6), minimal border `rounded-sm`
- **Navigation**: Sticky header with flex layout, smooth scroll behavior
- **Images**: Full-bleed product shots, no placeholder visuals
- **Spacing**: Tight rhythm — 4px, 8px, 16px, 24px, 32px

## Motion & Animation

- Scroll reveal: fade-in + slide-up on component visibility
- Hover: scale(1.05) on cards, opacity shift on buttons
- Transitions: 300ms cubic-bezier smooth easing
- Stats counter: animate numbers on scroll into view
- Navigation: smooth scroll anchors

## Differentiation

Clean grid-based layout with strategic red accent placement. Premium product imagery from Unsplash. High-contrast palette (black/white) with minimal grey hierarchy. Geometric display font (Space Grotesk) for bold, athletic feel. Responsive grid: 1 column mobile → 2 tablet → 4 desktop product cards.

## Dark Mode

Inverted luminance: bg `0.1 0 0`, text `0.95 0 0`, accent red `0.65 0.22 25`, borders `0.25 0 0`. Maintains contrast and premium feel.

## Signature Detail

Thin red accent bar beneath hero text and CTA buttons — reinforces brand identity without clutter.
