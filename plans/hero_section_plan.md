# Software Engineer Hero Section Plan

> **Note**: Implementation will be done using Sonnet 4.6 as requested.

## Context

The user wants a premium, dark-themed hero section for a software engineer portfolio website, inspired by a high-end product landing page. The reference design features:
- Deep black background with subtle gradients
- Bold, condensed headline typography
- Asymmetric layout with text anchored left
- Abstract 3D metallic ring/torus visual element
- Minimal navigation with outlined buttons
- Scroll indicator at bottom

**Goal**: Translate this luxury product aesthetic into a software engineer portfolio hero that feels equally premium and distinctive.

## Design Decisions

### Typography
- **Sora** (Google Font): Headlines - geometric sans-serif with modern feel
- **Ubuntu** (Google Font): Body text - readable, technical but friendly

### Visual Approach
Recreate the **3D metallic ring (torus)** from the reference using pure CSS:
- CSS 3D transforms with perspective for depth
- Multiple layered elements to form the ring shape
- Gradient shading to simulate chrome/metallic reflections
- Blur effects for motion/depth feel
- Subtle animation (slow rotation or floating)
- The ring will span across the viewport, partially behind the text for depth

### Color Palette
- Background: Pure black (#000) to dark gray (#0a0a0a)
- Text: White (#fff) for headlines, muted gray (#888) for body
- Accent: Subtle metallic silver/chrome gradients for the ring

### Layout
- Full viewport height hero
- Text anchored to the left (40% width)
- 3D ring visual spanning the viewport, positioned behind/around the text
- Minimal nav: Name/logo left, action buttons right

## Implementation Steps

### 1. Update `app/layout.tsx`
- Replace Geist fonts with Sora and Ubuntu from Google Fonts
- Configure font variables for Tailwind

### 2. Update `app/globals.css`
- Add CSS variables for the new fonts
- Add custom animations for ring rotation/floating
- Define gradient backgrounds
- Add 3D ring styling with transforms and metallic gradients

### 3. Create `app/components/HeroSection.tsx`
Component structure:
```
<section> (full height, dark bg, relative for positioning)
  <nav> (minimal header, z-index above ring)
    - Name/Logo (left)
    - Action buttons (right)
  </nav>

  <div> (3D ring visual - absolute positioned, spans viewport)
    - Multiple layered elements creating torus shape
    - CSS gradients for metallic chrome effect
    - Blur filter for depth/motion
  </div>

  <div> (main content area, z-index above ring)
    <div> (text content - left side)
      - Headline: "WYLISSE SANTOS." (Sora, bold, large)
      - Subtext (Ubuntu, light, smaller)
      - CTA button (outlined style)
    </div>
  </div>

  <footer> (scroll indicator at bottom)
    - "EXPLORE" with arrow
  </footer>
</section>
```

### 4. Update `app/page.tsx`
- Import and render HeroSection component

## Content Structure

**Headline**: "WYLISSE SANTOS." in bold, condensed typography (like "THE ETERNAL ARC." in reference)

**Tagline**: Two-line supporting text below the name, e.g.:
- "Engineered for performance."
- "Building the future, one line at a time."

**CTA**: Outlined button - "DISCOVER MY WORK" (matching the reference style)

## Files to Modify

| File | Action |
|------|--------|
| `app/layout.tsx` | Update fonts to Sora + Ubuntu |
| `app/globals.css` | Add animations, CSS variables, ring styles |
| `app/components/HeroSection.tsx` | Create new component with 3D ring |
| `app/page.tsx` | Import and use HeroSection |

## Reference Design Analysis

The reference shows:
1. A large chrome/metallic torus (ring) that spans diagonally across the viewport
2. Motion blur effect giving sense of movement
3. Dramatic rim lighting creating highlights on the metallic surface
4. The ring passes behind the text, creating depth layers
5. Gradient from bright highlights to deep shadows on the metal

## Verification

1. Run `npm run dev` to start the development server
2. Open browser to `http://localhost:3000`
3. Verify:
   - Fonts load correctly (Sora for headlines, Ubuntu for body)
   - Dark theme displays properly
   - 3D ring visual renders with metallic appearance
   - Layout is responsive on different screen sizes
   - Hover states work on buttons
