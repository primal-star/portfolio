# Design System Implementation Plan

## Context

Create a comprehensive design system for the portfolio based on reference images showing:
1. **Cards:** Large visual areas floating on pure black (NO visible borders), vertical dividers between columns, pill-shaped "Learn more" buttons with play icons
2. **Testimonials:** Clean text columns separated by vertical dividers only — no containers, just typography hierarchy

The goal: A simple showcase page at `/design-system` displaying all components with their variants.

---

## Design Principles (from references)

1. **Pure black background** — #000000, not dark gray
2. **Content floats** — No visible card borders; elements exist on black
3. **Vertical dividers** — Thin 1px lines separate horizontal content
4. **Opacity hierarchy** — Typography weight through white opacity levels
5. **Generous spacing** — Let content breathe
6. **Minimal decoration** — No shadows, no gradients on containers

---

## 1. Design Tokens

### Colors
```css
--ds-bg:             #000000;
--ds-fg-100:         rgba(255, 255, 255, 1.00);    /* Headlines, emphasis */
--ds-fg-85:          rgba(255, 255, 255, 0.85);    /* Body text */
--ds-fg-60:          rgba(255, 255, 255, 0.60);    /* Secondary text */
--ds-fg-45:          rgba(255, 255, 255, 0.45);    /* Muted text */
--ds-fg-30:          rgba(255, 255, 255, 0.30);    /* Labels, overlines */
--ds-fg-15:          rgba(255, 255, 255, 0.15);    /* Dividers */
--ds-fg-08:          rgba(255, 255, 255, 0.08);    /* Subtle borders */
--ds-fg-04:          rgba(255, 255, 255, 0.04);    /* Hover backgrounds */
```

### Typography Scale
| Token | Font | Weight | Size | Use |
|-------|------|--------|------|-----|
| `--ds-display` | Sora | 800 | clamp(48px, 8vw, 96px) | Hero headlines |
| `--ds-h1` | Sora | 700 | clamp(36px, 5vw, 64px) | Page sections |
| `--ds-h2` | Sora | 600 | clamp(24px, 3vw, 40px) | Section titles |
| `--ds-h3` | Sora | 600 | clamp(18px, 1.5vw, 24px) | Card titles |
| `--ds-body` | Ubuntu | 300 | clamp(15px, 1.2vw, 18px) | Body copy |
| `--ds-small` | Ubuntu | 300 | clamp(13px, 1vw, 15px) | Descriptions |
| `--ds-caption` | Ubuntu | 300 | 11px | Labels, overlines |

### Spacing Scale (8px base)
```css
--ds-space-1: 8px;    --ds-space-2: 16px;   --ds-space-3: 24px;
--ds-space-4: 32px;   --ds-space-5: 40px;   --ds-space-6: 48px;
--ds-space-8: 64px;   --ds-space-10: 80px;  --ds-space-12: 96px;
--ds-space-16: 128px;
```

---

## 2. Components

### 2.1 Buttons

**Primary Button (Pill)**
- Border: 1px solid rgba(255,255,255,0.25)
- Background: transparent
- Text: rgba(255,255,255,0.75)
- Padding: 14px 28px
- Border-radius: 100px (full pill)
- Optional: Play icon (▶) before text
- Hover: border → 0.45, text → 1.0, bg → 0.04

**Ghost Button**
- No border, no background
- Text: rgba(255,255,255,0.60)
- Hover: text → 1.0, underline appears

**Icon Button (Circle)**
- 40px × 40px circle
- Border: 1px solid rgba(255,255,255,0.18)
- Icon color: rgba(255,255,255,0.45)
- Hover: border → 0.35, icon → 0.80, bg → 0.04

### 2.2 Cards

**Feature Card** (from Image 1)
- NO border, NO background color — floats on black
- Structure:
  ```
  ┌─────────────────────────────┐
  │                             │
  │   [Large Visual Area]       │  ← 280px+ height, abstract graphic
  │                             │
  │      [▶ Learn more]         │  ← Pill button, centered
  │                             │
  └─────────────────────────────┘
    Title — Subtitle               ← Below visual, white + muted
    Description text               ← Small, muted
  ```
- Visual area: Can be image, gradient mesh, or abstract SVG
- Text below visual, NOT inside

**Info Card**
- Border: 1px solid rgba(255,255,255,0.08)
- Background: transparent (or 0.02 on hover)
- Padding: 32px
- Used for values, services, etc.

### 2.3 Dividers

**Horizontal Divider**
- Height: 1px
- Background: rgba(255,255,255,0.10)
- Full width or contained

**Vertical Divider**
- Width: 1px
- Background: rgba(255,255,255,0.10)
- Height: 100% of parent (or explicit height)
- Used between columns

### 2.4 Grid with Dividers

**Three-Column Layout**
```
┌────────────────┬────────────────┬────────────────┐
│                │                │                │
│   Column 1     │   Column 2     │   Column 3     │
│                │                │                │
└────────────────┴────────────────┴────────────────┘
        │                │
  (vertical dividers between columns)
```
- Columns: flex or CSS grid
- Gap: 0 (dividers handle spacing visually)
- Padding inside each column: 32-48px

### 2.5 Testimonial Block (from Image 2)

- NO card container — pure text
- Structure per column:
  ```
  "Quote text here..."

  Role Title          ← rgba(255,255,255,0.45)
  Company Name        ← rgba(255,255,255,0.85)
  ```
- Columns separated by vertical dividers
- Responsive: stack vertically on mobile with horizontal dividers

### 2.6 Timeline

**Horizontal (Desktop)**
```
    ●───────────●───────────●───────────●
    │           │           │           │
  Year        Year        Year        Year
  Title       Title       Title       Title
  Company     Company     Company     Company
  Desc        Desc        Desc        Desc
```
- Line: 1px, rgba(255,255,255,0.15)
- Dots: 10px circle, rgba(255,255,255,0.40) fill
- Scrollable container

**Vertical (Mobile)**
```
    ●  Year
    │  Title
    │  Company
    │  Description
    │
    ●  Year
    │  ...
```

### 2.7 Form Inputs

**Text Input**
- Border-bottom only: 1px solid rgba(255,255,255,0.15)
- Background: transparent
- Text: white
- Placeholder: rgba(255,255,255,0.30)
- Focus: border → rgba(255,255,255,0.45)
- No rounded corners

**Textarea**
- Same style, full border (1px)
- Resize: vertical only

**Select**
- Same border-bottom style
- Custom dropdown arrow icon

### 2.8 Modal

- Overlay: rgba(0,0,0,0.85) with backdrop-blur(16px)
- Modal: bg #000, border 1px solid rgba(255,255,255,0.08)
- Close button: icon button (X) top-right
- Padding: 48px

### 2.9 Badges

- Background: rgba(255,255,255,0.08)
- Text: rgba(255,255,255,0.70)
- Padding: 6px 14px
- Border-radius: 100px
- Font: Ubuntu 300, 11px, uppercase, 0.12em spacing

### 2.10 Tabs

- Tab text: rgba(255,255,255,0.45)
- Active tab: rgba(255,255,255,1.0) + underline (2px)
- Hover: rgba(255,255,255,0.70)
- No background, no borders

### 2.11 Accordion

- Header: flex between title and icon (+/-)
- Title: Sora 600, white
- Content: hidden by default, slides down
- Separator: 1px line between items

### 2.12 Tooltip

- Background: rgba(255,255,255,0.95)
- Text: #000000
- Padding: 8px 12px
- Border-radius: 6px
- Small arrow pointing to trigger

### 2.13 Navigation Patterns

Already implemented:
- **Curved Nav Menu** — slide-in panel with curved SVG edge
- **Sticky Header** — transparent with blur, logo centered

---

## 3. File Structure

```
app/
  design-system/
    page.tsx                    # Showcase page
  components/
    ui/
      Button.tsx                # All button variants
      Card.tsx                  # Feature card, info card
      Divider.tsx               # Horizontal & vertical
      GridWithDividers.tsx      # 3-col layout with dividers
      TestimonialBlock.tsx      # Quote + author columns
      Timeline.tsx              # Horizontal + vertical
      Input.tsx                 # Text, textarea
      Select.tsx                # Custom select
      Modal.tsx                 # Dialog overlay
      Badge.tsx                 # Tag/label pill
      Tabs.tsx                  # Tab navigation
      Accordion.tsx             # Expandable sections
      Tooltip.tsx               # Hover tooltip
      curved-menu.tsx           # (existing)
```

---

## 4. CSS Variables (add to globals.css)

```css
/* ─── Design System Tokens ───────────────────────────────────────────────── */

:root {
  /* Colors */
  --ds-bg:      #000000;
  --ds-fg-100:  rgba(255, 255, 255, 1.00);
  --ds-fg-85:   rgba(255, 255, 255, 0.85);
  --ds-fg-60:   rgba(255, 255, 255, 0.60);
  --ds-fg-45:   rgba(255, 255, 255, 0.45);
  --ds-fg-30:   rgba(255, 255, 255, 0.30);
  --ds-fg-15:   rgba(255, 255, 255, 0.15);
  --ds-fg-08:   rgba(255, 255, 255, 0.08);
  --ds-fg-04:   rgba(255, 255, 255, 0.04);

  /* Spacing */
  --ds-space-1: 8px;
  --ds-space-2: 16px;
  --ds-space-3: 24px;
  --ds-space-4: 32px;
  --ds-space-5: 40px;
  --ds-space-6: 48px;
  --ds-space-8: 64px;
  --ds-space-10: 80px;
  --ds-space-12: 96px;
  --ds-space-16: 128px;

  /* Border radius */
  --ds-radius-sm: 6px;
  --ds-radius-md: 12px;
  --ds-radius-lg: 16px;
  --ds-radius-full: 100px;

  /* Transitions */
  --ds-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --ds-duration: 0.25s;
}
```

---

## 5. Showcase Page Structure (`/design-system`)

1. **Hero** — "Design System" title, brief intro
2. **Colors** — Swatches showing all fg opacity levels
3. **Typography** — All text sizes with labels
4. **Spacing** — Visual blocks showing scale
5. **Buttons** — Primary, ghost, icon variants
6. **Cards** — Feature card, info card examples
7. **Dividers** — Horizontal and vertical examples
8. **Grid with Dividers** — 3-column demo
9. **Testimonials** — Example testimonial row
10. **Timeline** — Horizontal and vertical demo
11. **Form Inputs** — Text, textarea, select
12. **Modal** — Button to trigger demo modal
13. **Badges** — Various badge examples
14. **Tabs** — Demo tab navigation
15. **Accordion** — Demo expandable sections
16. **Tooltip** — Hover demo

Each section separated by horizontal dividers.

---

## 6. Files to Create

| File | Purpose |
|------|---------|
| `app/design-system/page.tsx` | Showcase page |
| `app/components/ui/Button.tsx` | Button component |
| `app/components/ui/Card.tsx` | Card variants |
| `app/components/ui/Divider.tsx` | Dividers |
| `app/components/ui/GridWithDividers.tsx` | Layout component |
| `app/components/ui/TestimonialBlock.tsx` | Testimonial layout |
| `app/components/ui/Timeline.tsx` | Timeline component |
| `app/components/ui/Input.tsx` | Form input |
| `app/components/ui/Select.tsx` | Custom select |
| `app/components/ui/Modal.tsx` | Modal dialog |
| `app/components/ui/Badge.tsx` | Badge pill |
| `app/components/ui/Tabs.tsx` | Tab navigation |
| `app/components/ui/Accordion.tsx` | Expandable panels |
| `app/components/ui/Tooltip.tsx` | Hover tooltip |

## 7. Files to Modify

| File | Changes |
|------|---------|
| `app/globals.css` | Add design system tokens (~40 lines) |

---

## 8. After Design System

Once the design system is complete, we'll refactor the About page to use these components properly:
- Replace ValuesSection with proper Feature Cards
- Replace TestimonialCarousel with TestimonialBlock (3-column with dividers)
- Fix WorkTimeline to use new Timeline component
- Ensure all spacing uses `--ds-space-*` tokens

---

## Verification

1. Run `npm run dev`
2. Navigate to `/design-system`
3. All component sections render correctly
4. Test responsive behavior (grid collapses, timeline switches)
5. Test interactive components (modal, tabs, accordion, tooltip)
6. Verify color/spacing tokens work across all components
