# Design Brief

## Direction
Professional Smart Home Dashboard — refined, elevated interface with rich ocean blue and vibrant teal. Bold color contrast paired with restrained decoration and 3-tier shadow hierarchy for clear information architecture and intuitive device control.

## Tone
Sophisticated, assertive, tech-forward. Precise control hierarchy through depth and spacing, inviting users to engage with device state changes through smooth, well-orchestrated interactions.

## Differentiation
3-tier shadow elevation (subtle/elevated/interactive) creates visual hierarchy across all sections. Richer ocean blue primary with vibrant teal secondary convey premium tech aesthetic. Warm amber gold dark mode primary adds sophistication and reduces eye strain. Status semantics: deep blue for actions, teal for secondaries, amber for "on" states, red for alerts. Room-grouped device layout with card-based controls.

## Color Palette

| Token      | Light OKLCH       | Dark OKLCH        | Role                           |
|------------|-------------------|-------------------|--------------------------------|
| background | 0.98 0.006 240    | 0.12 0.02 50      | Main surface (refined cool)    |
| foreground | 0.16 0.02 240     | 0.93 0.008 60     | Primary text (strong contrast) |
| card       | 1.0 0.003 240     | 0.16 0.022 50     | Elevated surfaces              |
| primary    | 0.38 0.16 240     | 0.65 0.2 70       | Rich ocean / warm amber        |
| accent     | 0.55 0.18 165     | 0.62 0.19 200     | Vibrant teal / bright cyan     |
| muted      | 0.92 0.008 235    | 0.21 0.025 50     | Disabled/tertiary states       |

## Typography
- Display: Space Grotesk 700/600 — geometric, commanding headings
- Body: Satoshi 400/500 — humanist sans-serif, clear labels and content
- Mono: Geist Mono 400 — data displays and settings
- Scale: hero `text-5xl font-bold`, h2 `text-3xl font-semibold`, label `text-xs font-semibold uppercase`, body `text-base leading-relaxed`

## Elevation & Depth
3-tier shadow hierarchy: (1) subtle: 2px/4px blur, light opacity — informational cards; (2) elevated: 4px/8px blur, medium opacity — interactive surfaces; (3) interactive: 2px base hover to 8px elevated — smooth hover state transitions; (4) modal: 20px/24px blur, strong opacity — overlays and dialogs. Smooth transitions (300ms) enhance perceived depth.

## Structural Zones

| Zone    | Light Background  | Dark Background | Border              | Notes                            |
|---------|-------------------|-----------------|---------------------|----------------------------------|
| Header  | bg-card shadow    | bg-card shadow  | border-border subtle| User greeting, date, theme       |
| Sidebar | bg-sidebar        | bg-sidebar      | border-sidebar-border persistent nav, icons, logo |
| Content | bg-background     | bg-background   | —                   | Main device grid (room groups)   |
| Section | bg-muted/15       | bg-muted/25     | border-border subtle| Room dividers with breathing room |
| Card    | bg-card elevated  | bg-card elevated| border-border subtle| Device/schedule interactive cards|

## Spacing & Rhythm
Spacious, breathable layout: 4px micro-spacing (xs gaps), 8px component spacing, 16px section gaps, 24px major section dividers. Card padding: 20px. Device grid gaps: 16px. Room group spacing: 24px vertical. List item spacing: 12px between items.

## Component Patterns
- **Buttons**: rounded-lg, primary/secondary color variants, smooth 150ms transitions, elevated shadow on hover, disabled muted state
- **Cards**: rounded-xl, card-elevated class, hover shadow-interactive-hover for interaction surfaces, 20px padding
- **Status badges**: green (on), red (alert), gray (inactive), consistent across light/dark
- **Toggles**: 300ms smooth transition with accent color, clear visual feedback
- **Summary cards**: metric number (text-5xl bold), label below, icon top-right, left accent border (4px, primary color)
- **Form fields**: 36px min height, border-input, focus ring-ring/20%, placeholder muted-foreground, 8px rounded corners
- **Skeleton loaders**: card-elevated placeholder, pulse animation 2s infinite, preserves layout dimensions
- **Error states**: destructive color badge, retry button, non-blocking per section
- **Activity feed**: timestamp (muted-foreground), action name (foreground), status indicator (semantic color), staggered fade-in 100ms/item

## Motion
- **Entrance**: fade-in 200ms, slide-up 300ms for cards and list items
- **Hover**: color/shadow smooth 300ms transition, scale-in micro (0.95→1) on interactive elements
- **Activation**: scale-in 150ms + fade-in on toggle/button press for micro-confirmation
- **List**: staggered fade-in 100ms per item for smooth sequential appearance
- **Toggle**: 300ms smooth state change with accent color glow (shadow)
- **Loading**: skeleton-pulse 2s infinite, non-blocking module-level failures
- **Notification**: slide-up 300ms entrance, scale-in 150ms appearance

## Constraints
- No raw color literals; use semantic tokens exclusively (bg-primary, text-foreground, border-border)
- Shadow hierarchy applies consistently: subtle on summary cards, elevated on device cards, interactive-hover on all interactive surfaces
- Sidebar persistent on desktop, collapsible on mobile (responsive breakpoints)
- Theme toggle preserves device state and notification history
- Typography weights: h1/h2 bold/600, labels semibold, body regular, emphasis medium
- Device status colors: green active, red alert, gray inactive — consistent across modes
- Form inputs: 36px height, 8px corners, 1px borders, 8px padding
- All transitions smooth 300ms default (faster interactions: 150ms, slower: 400ms)
- Border radius: 12px cards (rounded-xl), 8px buttons (rounded-lg), 6px inputs (rounded-md)
- No decorative gradients; depth via shadows only

## Signature Detail
Color contrast and shadow depth create premium tech aesthetic. Rich ocean blue + vibrant teal on light mode convey confidence and precision. Warm amber gold dark mode primary reduces fatigue while maintaining brand cohesion. 3-tier shadow hierarchy guides visual hierarchy without visual clutter. Logo (geometric house + hub + rings) reinforces connected intelligence through clean, stroke-based geometry.
