# Gallery Page — Immersive Portfolio Design Plan

## Design Philosophy

The gallery is **proof of craft**. It's not just a list of projects — it's a curated exhibition that demonstrates the same attention to detail visitors would expect from working with me.

Every project displayed should:
1. **Tell a story** — Problem → Approach → Result
2. **Show visual evidence** — Screenshots, demos, tangible output
3. **Reveal depth on demand** — Quick scan for busy visitors, deep dive for the curious
4. **Demonstrate range** — Full-stack capability across industries and scales

---

## Audience Personas (Revisited)

### Technical Visitors
- Want to see: Architecture decisions, code quality signals, tech stack choices
- Looking for: GitHub links, technical challenges solved, performance metrics
- Concerns: "Is this real production work or just tutorials?"

### Non-Technical Visitors
- Want to see: Polished final products, business outcomes, visual quality
- Looking for: Live site links, before/after impact, professional presentation
- Concerns: "Can they handle my project? Does their work look professional?"

### Design Approach
Every project card serves both audiences:
- **Thumbnail + Title** — Universal appeal (visual first)
- **Tagline** — Business outcome (non-tech friendly)
- **Tech badges** — Stack at a glance (tech signal)
- **Expanded view** — Full case study with both metrics AND technical details

---

## Emotional Journey

```
┌─────────────────────────────────────────────────────────────────┐
│ HERO: "Ideas built. Products shipped."                          │
│ Emotion: Confidence, anticipation, "this person delivers"       │
│ ─────────────────────────────────────────────────────────────── │
│ ↓ scroll                                                        │
├─────────────────────────────────────────────────────────────────┤
│ FEATURED PROJECTS: 2-3 flagship case studies                    │
│ Emotion: Impressed, "this is serious work"                      │
│ ─────────────────────────────────────────────────────────────── │
│ ↓ scroll                                                        │
├─────────────────────────────────────────────────────────────────┤
│ PROJECT GRID: Bento layout of additional work                   │
│ Emotion: Range, depth, "they've done so much"                   │
│ ─────────────────────────────────────────────────────────────── │
│ ↓ scroll                                                        │
├─────────────────────────────────────────────────────────────────┤
│ TECH STACK: Visual skill map                                    │
│ Emotion: Capability, breadth, "they can handle anything"        │
│ ─────────────────────────────────────────────────────────────── │
│ ↓ scroll                                                        │
├─────────────────────────────────────────────────────────────────┤
│ CTA: "Your project could be here"                               │
│ Emotion: Action, partnership, "let's work together"             │
└─────────────────────────────────────────────────────────────────┘
```

---

## Section-by-Section Design

### SECTION 1: Hero — "The Work"

**Concept**: A confident declaration paired with a visual taste of what's to come.

**Content**:
- Overline: `GALLERY`
- Headline: `IDEAS BUILT. PRODUCTS SHIPPED.`
- Subtext: "A curated collection of projects where I took concepts from napkin sketches to production reality."

**Visual Treatment**:
- Full viewport hero
- Floating project thumbnails behind headline (like service pills but images)
- Thumbnails at very low opacity, drifting subtly
- Kinetic headline reveal (same pattern as other pages)
- Scroll cue

**Motion**:
- Thumbnails parallax at different speeds
- On scroll, thumbnails converge toward the featured section

---

### SECTION 2: Featured Projects — "The Flagships"

**Concept**: 2-3 flagship projects get full spotlight treatment. These are the portfolio centerpieces.

**Featured Project Card Design**:
```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│  [PROJECT SCREENSHOT - parallax, covers ~70% height]                 │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  YEAR • ROLE • CATEGORY                                        │  │
│  │                                                                 │  │
│  │  PROJECT NAME                                           [Hero]  │  │
│  │  One-line tagline about the business outcome                   │  │
│  │                                                                 │  │
│  │  [React] [Node.js] [PostgreSQL] [AWS]                          │  │
│  │                                                                 │  │
│  │  [VIEW CASE STUDY →]                                           │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

**Layout**:
- Each featured project: full-width section
- Alternating left/right alignment of content
- Image: 60-70% of card, parallax effect
- Content: overlaid card with gradient backdrop

**Interaction**:
- Hover: Image zooms 1.03x, card lifts slightly
- Click "View Case Study": Expands into full case study modal/overlay

**Case Study Modal Content**:
- Hero image carousel (3-5 screenshots)
- Challenge / Solution / Results format
- Detailed tech stack with explanations
- Metrics (performance gains, user impact)
- Links: Live site, GitHub (if public)
- "Next project" / "Previous project" navigation

---

### SECTION 3: Project Grid — "The Collection"

**Concept**: A bento-style grid showcasing breadth of work. Visual variety keeps it interesting.

**Grid Layout — "Bento"**:
```
┌────────────────┬────────┬────────┐
│                │   B    │   C    │
│       A        ├────────┼────────┤
│   (2x2)        │   D    │   E    │
├────────┬───────┴────────┼────────┤
│   F    │       G        │   H    │
│        │     (2x1)      │        │
└────────┴────────────────┴────────┘
```

Different card sizes:
- **Large (2x2)**: Flagship or visually impressive projects
- **Wide (2x1)**: Horizontal screenshots (dashboards, landing pages)
- **Tall (1x2)**: Vertical screenshots (mobile apps)
- **Standard (1x1)**: Default size

**Card Design**:
- Default: Thumbnail fills card, title overlay at bottom
- Hover:
  - Thumbnail scales 1.05x
  - Overlay expands to show tagline + tech stack
  - Subtle border glow
- Click: Opens project modal

**Categories** (for filtering, optional):
- All
- Web Apps
- Platforms
- Landing Pages
- Open Source

---

### SECTION 4: Tech Stack — "The Toolkit"

**Concept**: Visual representation of technical capabilities. Reinforces breadth and depth.

**Categories**:
- **Frontend**: React, Next.js, TypeScript, Tailwind, Framer Motion
- **Backend**: Node.js, Express, GraphQL, REST APIs
- **Database**: PostgreSQL, MongoDB, Redis, Prisma
- **DevOps**: AWS, Vercel, Docker, GitHub Actions
- **Tools**: Git, Figma, Linear, Notion

**Visual Treatment**:
- Grid of technology icons/logos
- Each icon: Subtle floating animation
- Category headers
- On hover: Icon pulses, name tooltip appears
- Scroll-triggered stagger entrance

**Design**:
- Minimal, monochrome icons (to match dark theme)
- Small text labels below each
- Not overwhelming — curated selection

---

### SECTION 5: CTA — "The Invitation"

**Concept**: "Your project could be the next one in this gallery."

**Content**:
- Headline: "YOUR PROJECT COULD BE NEXT"
- Subtext: "I'm selective about what I take on — but when it's a fit, I go all in. Let's talk about your vision."
- Primary CTA: "START A CONVERSATION"
- Secondary: Email link

**Visual Treatment**:
- Same pattern as ServicesCTA / AboutCTA
- Ghost text "NEXT" behind
- Ambient blobs
- Magnetic button + pulse ring

---

## Project Modal / Case Study Overlay

When a project is clicked, a full-screen modal opens with:

**Structure**:
```
┌───────────────────────────────────────────────────────────────────────┐
│ [← Back to gallery]                                      [✕ Close]   │
├───────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  [IMAGE CAROUSEL — full width, 60vh]                                  │
│  ← •••• →                                                             │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  PROJECT NAME                                                         │
│  Tagline describing the business outcome                              │
│                                                                       │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐                      │
│  │ YEAR        │ │ ROLE        │ │ TIMELINE    │                      │
│  │ 2024        │ │ Full-Stack  │ │ 8 weeks     │                      │
│  └─────────────┘ └─────────────┘ └─────────────┘                      │
│                                                                       │
│  ─────────────────────────────────────────────────────────────────    │
│                                                                       │
│  THE CHALLENGE                                                        │
│  Description of the problem that needed solving...                    │
│                                                                       │
│  THE APPROACH                                                         │
│  How I tackled it — architecture, decisions, process...               │
│                                                                       │
│  THE RESULTS                                                          │
│  Metrics, outcomes, impact...                                         │
│                                                                       │
│  ─────────────────────────────────────────────────────────────────    │
│                                                                       │
│  TECH STACK                                                           │
│  [React] [Next.js] [Node.js] [PostgreSQL] [AWS]                       │
│                                                                       │
│  LINKS                                                                │
│  [🌐 Live Site]  [📂 GitHub]                                          │
│                                                                       │
│  ─────────────────────────────────────────────────────────────────    │
│                                                                       │
│  [← Previous: Project Name]          [Next: Project Name →]           │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

**Motion**:
- Modal enters with scale + fade
- Image carousel: smooth slide transitions
- Content staggers in after modal opens
- Close: reverse animation

---

## Sample Project Data

### Featured Projects (3)

**1. Kondoverse Platform**
- Year: 2024
- Role: Senior Software Engineer (Architecture Lead)
- Category: Real Estate Platform
- Tagline: "A next-gen real estate platform handling 50k+ monthly property searches."
- Challenge: Legacy system couldn't scale; 8s page loads.
- Approach: Event-driven architecture, Redis caching, optimized queries.
- Results: 0.9s load time, 5x traffic capacity, 40% better conversion.
- Stack: Next.js, Node.js, PostgreSQL, Redis, AWS
- Links: Live site

**2. SaaS Analytics Dashboard**
- Year: 2023
- Role: Full-Stack Developer
- Category: SaaS / B2B
- Tagline: "Real-time analytics dashboard serving 200k+ monthly active users."
- Challenge: Startup needed full product in 8 weeks, zero team.
- Approach: Built end-to-end: auth, billing, dashboards, REST API.
- Results: Launched on time, 300 users in week one, acquired by Series A.
- Stack: React, Node.js, Stripe, Supabase
- Links: Live site, GitHub

**3. Developer Documentation Platform**
- Year: 2023
- Role: Frontend Engineer
- Category: Developer Tools
- Tagline: "Documentation platform that reduced developer onboarding from 3 weeks to 2 days."
- Challenge: No docs, no tests, inconsistent API.
- Approach: Typed contracts, auto-generated docs, comprehensive tests.
- Results: Onboarding time -85%, support tickets -60%.
- Stack: TypeScript, GraphQL, MDX, Algolia
- Links: Live site

### Grid Projects (6-8)

- E-commerce storefront (Next.js, Shopify)
- Mobile-first booking app (React Native, Node.js)
- Internal admin dashboard (React, Prisma)
- Marketing landing page (Next.js, Framer Motion)
- API integration layer (Node.js, GraphQL Federation)
- Open-source CLI tool (TypeScript, Commander)
- Personal portfolio (this site!)
- Chrome extension (React, Manifest V3)

---

## Technical Implementation

### Files to Create

```
app/gallery/
  page.tsx                    # Main page wrapper

app/components/gallery/
  GalleryHero.tsx             # Hero with floating thumbnails
  FeaturedProjects.tsx        # Featured project cards
  FeaturedProjectCard.tsx     # Individual featured card
  ProjectGrid.tsx             # Bento grid of projects
  ProjectCard.tsx             # Individual grid card
  ProjectModal.tsx            # Full case study modal
  TechStackGrid.tsx           # Technology icons grid
  GalleryCTA.tsx              # Final CTA
```

### Reusing Components
- `OrganicBlob` — ambient backgrounds
- `TextReveal` — hero headline, section titles
- `FloatingCard` — project cards
- `MagneticElement` — CTA buttons
- `ParallaxLayer` — image parallax
- `SmoothScrollProvider` — page wrapper

### New Components Needed

1. **`ImageCarousel.tsx`** — Smooth carousel for project screenshots
2. **`BentoGrid.tsx`** — CSS grid layout with varied cell sizes
3. **`ProjectModal.tsx`** — Full-screen overlay with case study
4. **`TechIcon.tsx`** — Individual tech stack icon with hover effect

### CSS Additions to globals.css
```css
/* Bento grid */
.bento-grid { ... }

/* Project card hover states */
.project-card { ... }

/* Modal overlay */
.project-modal-overlay { ... }

/* Tech stack grid */
.tech-stack-grid { ... }
```

---

## Implementation Phases

### Phase 1: Data & Hero
- [ ] Define project data structure (TypeScript interfaces)
- [ ] Create sample project data (JSON or inline)
- [ ] Create `GalleryHero.tsx` with floating thumbnails
- [ ] Add scroll cue

### Phase 2: Featured Projects
- [ ] Create `FeaturedProjectCard.tsx` with parallax image
- [ ] Create `FeaturedProjects.tsx` section
- [ ] Implement image zoom on hover
- [ ] Add "View Case Study" interaction

### Phase 3: Project Modal
- [ ] Create `ProjectModal.tsx` with AnimatePresence
- [ ] Implement `ImageCarousel.tsx` for screenshots
- [ ] Add prev/next navigation
- [ ] Body scroll lock when modal open

### Phase 4: Bento Grid
- [ ] Create `ProjectCard.tsx` with hover reveal
- [ ] Create `ProjectGrid.tsx` with bento layout
- [ ] Implement grid card interactions
- [ ] Connect to modal

### Phase 5: Tech Stack & CTA
- [ ] Create `TechIcon.tsx` component
- [ ] Create `TechStackGrid.tsx` section
- [ ] Create `GalleryCTA.tsx`

### Phase 6: Polish
- [ ] Scroll animations for all sections
- [ ] Mobile responsive pass
- [ ] Performance optimization (image lazy loading)
- [ ] Reduced motion support

---

## Visual Design Details

### Image Treatment
- All project images: Rounded corners (12-16px)
- Subtle drop shadow
- On dark backgrounds: faint border (1px rgba(255,255,255,0.08))
- Lazy loading with blur-up placeholder

### Color Accents
- Stay mostly monochrome
- Tech badges: Very subtle category colors (optional)
  - Frontend: Slight blue tint
  - Backend: Slight green tint
  - DevOps: Slight orange tint

### Typography
- Same as other pages (Sora + Ubuntu)
- Project titles: Sora 600-700
- Descriptions: Ubuntu 300
- Tech badges: Ubuntu 400, letter-spacing

---

## Interactions Summary

| Element | Hover | Click |
|---------|-------|-------|
| Featured card | Image zoom 1.03x, card lift | Opens modal |
| Grid card | Image zoom 1.05x, reveal overlay | Opens modal |
| Tech icon | Scale 1.1x, glow | None (or tooltip) |
| Modal prev/next | Underline | Navigate |
| CTA button | Magnetic pull | Navigate to contact |

---

## Success Metrics

The gallery should:
1. **Demonstrate competence** — "This person ships real products"
2. **Show range** — "They can handle frontend, backend, full products"
3. **Prove attention to detail** — The gallery itself is a portfolio piece
4. **Convert to contact** — Clear path to CTA
5. **Work for all visitors** — Visual appeal + technical depth on demand
