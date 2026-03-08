# About Page Implementation Plan

## Context

Create an About page ("parcours") for the portfolio that showcases: who I am, my vision, my values, work history timeline, client testimonials, and a closing CTA. The page must feel cohesive with the existing HeroSection (dark aesthetic, Sora/Ubuntu fonts, staggered fade-up animations).

**User Decisions:**
- Timeline: Horizontal scroll on desktop, vertical on mobile
- Testimonials: Carousel slider (one at a time)
- Visual: Section dividers only (no decorative elements)

---

## Architecture

```
app/
  about/
    page.tsx                    # Page entry point
  components/
    about/
      AboutHero.tsx             # Intro section
      VisionSection.tsx         # Vision/mission
      ValuesSection.tsx         # Core values grid (3-4 cards)
      WorkTimeline.tsx          # Responsive timeline
      TestimonialCarousel.tsx   # Framer Motion carousel
      AboutCTA.tsx              # Call-to-action
```

---

## Sections Breakdown

### 1. AboutHero
- Full intro with overline ("ABOUT ME"), name, and brief tagline
- Reuses existing `hero-text` animation classes
- Min-height: `80vh`

### 2. VisionSection
- Section label + headline + 2-4 sentence paragraph
- Same fade-up pattern

### 3. ValuesSection
- Responsive grid: `repeat(auto-fit, minmax(260px, 1fr))`
- Each card: icon (Lucide), title, short description
- Glass-morphism style (matches nav cards)
- Staggered animation delays

### 4. WorkTimeline

**Desktop (>768px):** Horizontal scrollable track
- Flex row with horizontal line
- Dots marking each position
- Each item: year, title, company, description

**Mobile (<=768px):** Vertical timeline
- Left-side line with dots
- Stacked items

### 5. TestimonialCarousel
- Framer Motion `AnimatePresence` for slide transitions
- Navigation: prev/next arrows + dots
- Centered layout, max-width 800px
- Quote in italic Sora, author info below

### 6. AboutCTA
- Headline: "LET'S WORK TOGETHER"
- Brief invitation text
- Reuses `.cta-btn` with shimmer effect

---

## CSS Additions (globals.css)

### Section Divider
```css
.section-divider {
  width: 100%;
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: clamp(60px, 10vw, 120px) 0;
}
```

### Section Label
```css
.section-label {
  display: block;
  font-family: var(--font-ubuntu);
  font-weight: 300;
  font-size: 11px;
  letter-spacing: 0.38em;
  color: rgba(255, 255, 255, 0.30);
  text-transform: uppercase;
  margin-bottom: 22px;
}
```

### Values Grid
```css
.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: clamp(24px, 4vw, 48px);
  margin-top: 48px;
}

.value-card {
  padding: clamp(24px, 3vw, 40px);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  opacity: 0;
  animation: fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.value-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-4px);
}
```

### Timeline Desktop
```css
.timeline-desktop {
  display: block;
  overflow-x: auto;
  padding: 40px 0;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
}

.timeline-track {
  display: flex;
  min-width: max-content;
  position: relative;
  padding: 60px clamp(20px, 5vw, 80px);
}

.timeline-line {
  position: absolute;
  top: 60px;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(255, 255, 255, 0.15);
}

.timeline-item {
  flex: 0 0 280px;
  position: relative;
  padding-top: 30px;
  padding-right: 40px;
  opacity: 0;
  animation: fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.timeline-dot {
  position: absolute;
  top: 0;
  left: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.5);
  transform: translateY(-50%);
}

@media (max-width: 768px) {
  .timeline-desktop { display: none; }
}
```

### Timeline Mobile
```css
.timeline-mobile {
  display: none;
  position: relative;
  padding-left: 32px;
}

.timeline-mobile::before {
  content: '';
  position: absolute;
  top: 0;
  left: 5px;
  width: 1px;
  height: 100%;
  background: rgba(255, 255, 255, 0.15);
}

@media (max-width: 768px) {
  .timeline-mobile {
    display: block;
  }

  .timeline-mobile .timeline-item {
    padding: 0 0 48px 0;
    flex: none;
    width: 100%;
  }

  .timeline-mobile .timeline-dot {
    left: -32px;
    top: 4px;
    transform: translateX(-50%);
  }
}
```

### Testimonial Carousel
```css
.testimonial-carousel {
  max-width: 800px;
  margin: 48px auto 0;
  position: relative;
  overflow: hidden;
  min-height: 280px;
}

.testimonial-card {
  padding: clamp(24px, 4vw, 48px);
  text-align: center;
}

.testimonial-quote {
  font-family: var(--font-sora);
  font-weight: 300;
  font-size: clamp(18px, 2.5vw, 28px);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  font-style: italic;
  margin-bottom: 32px;
}

.testimonial-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.testimonial-arrow {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: transparent;
  color: rgba(255, 255, 255, 0.45);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, background 0.2s, color 0.2s;
}

.testimonial-arrow:hover {
  border-color: rgba(255, 255, 255, 0.40);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.80);
}

.testimonial-dots {
  display: flex;
  gap: 8px;
}

.testimonial-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.20);
  border: none;
  cursor: pointer;
  padding: 0;
  transition: background 0.3s;
}

.testimonial-dot.active {
  background: rgba(255, 255, 255, 0.70);
}
```

### About CTA
```css
.about-cta {
  padding: clamp(80px, 12vw, 160px) clamp(20px, 5vw, 80px);
  text-align: center;
}

.about-cta h2 {
  font-family: var(--font-sora);
  font-weight: 700;
  font-size: clamp(32px, 5vw, 56px);
  letter-spacing: -0.02em;
  color: #ffffff;
  margin-bottom: 20px;
}

.about-cta p {
  font-family: var(--font-ubuntu);
  font-weight: 300;
  font-size: clamp(14px, 1.3vw, 18px);
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.45);
  max-width: 500px;
  margin: 0 auto 40px;
}
```

---

## Animation Strategy

| Section | Approach |
|---------|----------|
| AboutHero | `hero-text-d1/d2/d3` classes (existing) |
| Vision | Same fade-up pattern |
| Values | Per-card delay: `0.1 + index * 0.15s` |
| Timeline | Per-item delay: `0.1 + index * 0.12s` |
| Testimonials | Framer Motion slide (x + opacity) |
| CTA | `hero-text` classes |

---

## Navigation

Import `CurvedNavMenu` from `../ui/curved-menu` and add a simple header bar with menu button (similar to HeroSection nav pattern).

---

## Files to Create

| File | Purpose |
|------|---------|
| `app/about/page.tsx` | Page entry |
| `app/components/about/AboutHero.tsx` | Intro section |
| `app/components/about/VisionSection.tsx` | Vision section |
| `app/components/about/ValuesSection.tsx` | Values grid |
| `app/components/about/WorkTimeline.tsx` | Timeline (both layouts) |
| `app/components/about/TestimonialCarousel.tsx` | Carousel |
| `app/components/about/AboutCTA.tsx` | CTA section |

## Files to Modify

| File | Changes |
|------|---------|
| `app/globals.css` | Add ~120 lines (divider, values, timeline, testimonial, CTA styles) |

---

## Critical Files to Reference

- `app/globals.css` - Design tokens, existing animations
- `app/components/HeroSection.tsx` - Typography patterns, layout conventions
- `app/components/ui/curved-menu.tsx` - Framer Motion patterns for carousel

---

## Verification

1. Run `npm run dev`
2. Navigate to `/about`
3. Check each section loads with staggered animations
4. Resize browser: timeline switches from horizontal to vertical at 768px
5. Test testimonial carousel navigation (arrows, dots)
6. Click CTA button
7. Open navigation menu (should work same as home page)
8. Test on mobile viewport
