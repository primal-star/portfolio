# Navigation Menu Implementation Plan

## Context

Implement a fullscreen navigation overlay triggered by the hamburger menu button. When opened, it covers the entire viewport with a backdrop-blurred dark background. Navigation links are displayed as cards with icons and text in a responsive grid layout.

**Navigation Links:** Home, About, Gallery, Services, Contact

---

## Design Decisions

### Visual Style
- **Backdrop:** `backdrop-filter: blur(24px)` over `rgba(0,0,0,0.88)` — content behind is softly visible
- **Cards:** Dark glass-morphism style (`rgba(255,255,255,0.03)` bg, subtle border, hover glow)
- **Icons:** Simple line icons matching the site's minimal aesthetic
- **Typography:** Sora for card titles, Ubuntu for descriptions
- **Close button:** Circular outlined button (matches existing nav buttons)

### Layout (Grid)
- **Desktop (>1024px):** 3 columns, ~280px card width
- **Tablet (768–1024px):** 2 columns
- **Mobile (<768px):** 2 columns, smaller cards, reduced padding

### Animations
- **Overlay entrance:** Fade in (opacity 0→1, 300ms)
- **Cards entrance:** Staggered slide-up (translateY + opacity, 50ms delay each)
- **Card hover:** Border brightens, subtle scale, glow shadow
- **Close:** Reverse animations (150ms)

---

## Architecture

```
app/
├── components/
│   ├── HeroSection.tsx     ← Add state: isMenuOpen, pass toggle to button
│   └── NavMenu.tsx         ← NEW: fullscreen overlay component
└── globals.css             ← Add overlay + card styles
```

### State Flow
```
HeroSection
  │
  ├── useState(isMenuOpen)
  │
  ├── <nav>
  │     └── Menu button → onClick: setIsMenuOpen(true)
  │
  └── <NavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
```

---

## Component: NavMenu.tsx

```tsx
interface NavMenuItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

interface NavMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
```

### JSX Structure
```
<div className="nav-overlay">              // fixed inset-0, backdrop-blur
  <div className="nav-overlay-inner">      // flex container for centering

    <button className="nav-close">X</button>

    <nav className="nav-grid">             // CSS grid, responsive columns
      {items.map((item, i) => (
        <a className="nav-card" style={{ animationDelay: `${i * 50}ms` }}>
          <div className="nav-card-icon">{item.icon}</div>
          <div className="nav-card-text">
            <span className="nav-card-title">{item.title}</span>
            <span className="nav-card-desc">{item.description}</span>
          </div>
        </a>
      ))}
    </nav>

  </div>
</div>
```

### Navigation Items
| Title    | Description                  | Icon                |
|----------|------------------------------|---------------------|
| Home     | Back to the beginning        | House               |
| About    | Who I am                     | User                |
| Gallery  | Featured work                | Grid/Images         |
| Services | What I offer                 | Briefcase/Code      |
| Contact  | Get in touch                 | Mail                |

---

## CSS Additions (globals.css)

### Overlay
```css
.nav-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.nav-overlay.open {
  opacity: 1;
  visibility: visible;
}
```

### Close Button
```css
.nav-close {
  position: absolute;
  top: 26px;
  right: clamp(20px, 5vw, 80px);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.nav-close:hover {
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
}
```

### Grid
```css
.nav-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(180px, 260px));
  gap: 20px;
  padding: clamp(40px, 8vh, 100px) clamp(20px, 5vw, 80px);
  max-width: 900px;
}

@media (max-width: 1024px) {
  .nav-grid {
    grid-template-columns: repeat(2, 1fr);
    max-width: 560px;
  }
}

@media (max-width: 480px) {
  .nav-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    max-width: 100%;
  }
}
```

### Card
```css
.nav-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding: clamp(20px, 3vw, 28px);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  text-decoration: none;
  color: #fff;
  transition: all 0.25s ease;
  /* entrance animation */
  opacity: 0;
  transform: translateY(20px);
}

.nav-overlay.open .nav-card {
  animation: nav-card-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.nav-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.18);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(255, 255, 255, 0.04);
}

@keyframes nav-card-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.nav-card-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
}

.nav-card-title {
  font-family: var(--font-sora);
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.01em;
}

.nav-card-desc {
  font-family: var(--font-ubuntu);
  font-weight: 300;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 2px;
}
```

---

## Files to Modify

| File | Action |
|------|--------|
| `app/components/NavMenu.tsx` | **Create** — fullscreen overlay with card grid |
| `app/components/HeroSection.tsx` | **Edit** — add `isMenuOpen` state, wire up menu button, render NavMenu |
| `app/globals.css` | **Edit** — add `.nav-overlay`, `.nav-grid`, `.nav-card`, animations |

---

## Accessibility

- `aria-expanded` on menu button
- `aria-hidden` on overlay when closed
- Focus trap inside overlay when open (useEffect with keydown listener)
- Close on Escape key press
- Close button has `aria-label="Close menu"`

---

## Verification

1. Run `npm run dev`
2. Click hamburger menu button → overlay appears with blur
3. Cards stagger in with animation
4. Hover cards → visual feedback
5. Click a card → navigates (or closes for now)
6. Click X or press Escape → overlay closes
7. Resize browser → grid reflows responsively (3 → 2 → 2 col)
8. Test on mobile viewport → cards adapt, touch-friendly size
