# Contact Page — Redesign Plan

## Diagnosis of the Current Problem

The current form fails on three fundamental levels:

1. **Zero depth / no layer system** — underline-only inputs on a pure `#000` background are
   invisible. A UI needs at minimum three depth layers: background → surface → interactive.
   The current form has one layer: black.

2. **No spatial anchor** — the form floats in open space with nothing to hold it. The reference
   image's genius is using the map as a spatial anchor that gives the UI a "location in the world."
   Our form needs its own equivalent anchor — something that grounds it visually.

3. **No motion narrative** — every other page has living, breathing elements that react to
   scroll and time. The form is static HTML sitting in the void.

---

## Core Design Concept: "TRANSMISSION"

```
The visitor is transmitting a signal to the developer.
Left side = "the channel" — who receives.
Right side = "the terminal" — how you send.
```

This concept drives every decision: layout, motion, color, copy.

---

## Three-Layer Depth System

| Layer | What | Style |
|-------|------|-------|
| Background | Orbital network SVG + blobs | `#000`, rotating ~1rpm |
| Surface | Form glass panel + left rail card | `rgba(255,255,255,0.03)` + `1px border rgba(255,255,255,0.07)` |
| Interactive | Input fields | `rgba(255,255,255,0.05)` bg + `1px border rgba(255,255,255,0.12)`, focus → `border rgba(255,255,255,0.32)` + glow |

The depth system is what was completely absent before. This gives fields definition and makes
the UI readable.

---

## Layout: Full-Height Cinematic Split

```
┌─────────────────────────────────┬────────────────────────────────────────┐
│                                 │                                        │
│   LEFT RAIL (38%)               │   FORM PANEL (62%)                     │
│                                 │   ┌────────────────────────────────┐   │
│   [ORBITAL SVG — background]    │   │  glass panel background        │   │
│                                 │   │                                │   │
│   ┌──────────────────────────┐  │   │  Name        Email             │   │
│   │ Contact card (glass)     │  │   │  ─────────   ─────────         │   │
│   │                          │  │   │                                │   │
│   │  ● Available             │  │   │  What are you building?        │   │
│   │  < 24h response          │  │   │  [Web App] [Mobile] [Platform] │   │
│   │                          │  │   │  [Consulting] [Other]          │   │
│   │  Email ↗                 │  │   │                                │   │
│   │  LinkedIn ↗              │  │   │  Budget range (optional)       │   │
│   │  GitHub ↗                │  │   │  [Under $5k] [$5k–$15k] …     │   │
│   │                          │  │   │                                │   │
│   │  "I'm selective…"        │  │   │  Message                       │   │
│   └──────────────────────────┘  │   │  ┌──────────────────────────┐  │   │
│                                 │   │  │                          │  │   │
│                                 │   │  └──────────────────────────┘  │   │
│                                 │   │                                │   │
│                                 │   │  [ SEND MESSAGE ────────── → ] │   │
│                                 │   └────────────────────────────────┘   │
└─────────────────────────────────┴────────────────────────────────────────┘
```

---

## Left Rail: "The Channel"

### Orbital Network Background

An SVG rendered absolutely behind the content:
- 3 concentric circles, `stroke: rgba(255,255,255,0.04)`, radii 120px / 220px / 340px
- 8 nodes (filled dots, `rgba(255,255,255,0.12)`) placed at irregular angles around the circles
- 6 connecting lines between nodes, `stroke-dasharray` animated to pulse
- The whole SVG is a `motion.div` with `animate={{ rotate: 360 }}` at 90s duration
- This suggests a network, connectivity, signal — perfect anchor

### Glass Contact Card

Positioned in the center-left of the rail:
```
background: rgba(255,255,255,0.03)
border: 1px solid rgba(255,255,255,0.09)
border-radius: 20px
backdrop-filter: blur(12px)
padding: 36px
```

Inside the card:
- **Availability**: green pulsing dot + "Available for new projects"
- **Response time**: `< 24h` in Sora 600, large
- **Divider line**
- **Channel links**: Email, LinkedIn, GitHub — each as a row with icon + value + external arrow
  - Hover: underline slides in from left, color brightens
- **Divider line**
- **Personal note**: italic, Ubuntu 300, low opacity

The card itself animates in: `initial={{ opacity:0, x:-32 }}` with `whileInView`

---

## Right Rail: "The Terminal"

### Glass Form Panel

```
background: rgba(255,255,255,0.025)
border: 1px solid rgba(255,255,255,0.08)
border-radius: 24px
padding: clamp(32px, 5vw, 56px)
```

The panel itself enters from below: `initial={{ opacity:0, y:48 }}` with `whileInView`

### Input Field System (BOX STYLE)

Each field:
```
background: rgba(255,255,255,0.05)
border: 1px solid rgba(255,255,255,0.10)
border-radius: 10px
padding: 14px 18px
```

Label sits ABOVE the field (not floating inside). Small, uppercase, tracking.

On focus (framer-motion motion values):
```
border-color → rgba(255,255,255,0.30)
background   → rgba(255,255,255,0.07)
box-shadow   → 0 0 0 3px rgba(255,255,255,0.04)
```

**This is the critical fix**: box fields with explicit borders = visible, distinct, inviting.

### Field Layout

- Row 1: Name | Email (2-col)
- Row 2: "What are you building?" pill group
- Row 3: "Budget range" pill group
- Row 4: Message (textarea, box style, auto height)
- Row 5: Submit button (full width)

Fields stagger in with `delay` increments of 0.07s.

### Submit Button

Full width. On hover: white fill sweeps from left to right, text turns `#000`.
This is the highest-contrast interaction on the page — it signals "THIS is the action."

```
normal:  transparent bg, white border, white/50 text
hover:   white bg, #000 text (sweep animation left→right)
sending: pulse/spinner
```

### Pill Selectors

Same pill pattern as gallery tech stack, but with form selection behavior:
- Unselected: `border rgba(255,255,255,0.10)`, text `rgba(255,255,255,0.35)`
- Selected: `border rgba(255,255,255,0.30)`, `bg rgba(255,255,255,0.08)`, text `#fff`
- Hover: subtle lift via `whileHover={{ y: -1 }}`

---

## Motion Narrative

### On page load / scroll into section
1. Background orbital SVG is already rotating (ambient, always on)
2. Section title staggers in from left
3. Left card slides in from left: `x: -32 → 0`
4. Right glass panel rises: `y: 48 → 0`
5. Fields stagger in inside the panel (each 70ms apart)

### On field interaction
- Focus: border and background transition (CSS transition + motion value for glow)
- The active field has a very faint radial glow `box-shadow: 0 0 20px rgba(255,255,255,0.04)`

### On submit (sending)
- Button shows spinner
- Form fields reduce to `opacity: 0.4` (locked)
- A subtle pulse wave emanates from the submit button

### On success
- Form panel content fades + slides down
- Success state rises: checkmark SVG draws, text staggers in (same as before, works great)

### The orbital SVG ambient
- Always rotating (doesn't depend on scroll)
- Connecting lines have animated `strokeDashoffset` that creates a "traveling signal" effect
- This is the LIFE of the page — even when the user isn't interacting, the page breathes

---

## Visual Hierarchy Summary

```
Most visible:     Submit button (white fill on hover)
Second:           Input fields (visible boxes, glow on focus)
Third:            Left card (glass, visible but secondary)
Least visible:    Orbital network (ambient, almost subliminal)
```

This hierarchy guides the eye exactly where we want it: right to the form, then to the submit.

---

## Files to Modify / Create

```
app/components/contact/
  ContactForm.tsx     ← Full rewrite — split layout + glass panel + box inputs
  FormSuccess.tsx     ← Keep as-is (works well)
  ContactHero.tsx     ← Keep as-is (works well)
  OrbitalNetwork.tsx  ← New: SVG orbital animation component

globals.css           ← New contact classes
```

---

## CSS Additions

```css
.contact-split           — 38/62 two-col, stacks on mobile
.contact-card            — glass card (left rail)
.contact-form-panel      — glass panel (right rail)
.contact-input-box       — box input with transitions
.contact-input-box:focus — brighten border + glow
.contact-pill            — pill selector base
.contact-pill--active    — selected state
.contact-submit          — full-width, sweep fill
```

---

## Why This Works

1. **Depth**: Three-layer system (black / glass / box) makes everything readable
2. **Anchor**: Orbital SVG gives the page a living, breathing visual foundation
3. **Motion**: Stagger entrance + ambient rotation + field glow = "alive" feeling
4. **Clarity**: Box inputs with labels above = unambiguous, frictionless UX
5. **Drama**: White-fill submit button = clear, exciting moment of action
6. **Consistency**: Glass panels match the gallery modal and nav overlay aesthetic
