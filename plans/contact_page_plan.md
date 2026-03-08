# Contact Page — Plan

## Design Philosophy

The contact page is the **final act of persuasion**. The visitor has seen the about, the services, the gallery — they're interested. Now we must remove every friction point and make reaching out feel natural, almost inevitable.

The page should feel like a **conversation beginning**, not a form to fill out. Tone: warm confidence. Not "submit a request" — more "let's talk".

---

## Emotional Journey

```
┌──────────────────────────────────────────────────────┐
│ HERO: "Let's build something."                       │
│ Emotion: Invitation, warmth, "I'm ready for you"    │
│ ──────────────────────────────────────────────────── │
│ ↓ scroll / direct view                               │
├──────────────────────────────────────────────────────┤
│ FORM SECTION: Split layout                           │
│ LEFT: Context — availability, what to expect, links  │
│ RIGHT: The form — name, email, project type, message │
│ Emotion: Trust, ease, "this is safe to do"           │
│ ──────────────────────────────────────────────────── │
│ ↓ on submit                                          │
├──────────────────────────────────────────────────────┤
│ SUCCESS STATE: Animated confirmation                 │
│ Emotion: Delight, "I'm already looking forward to it"│
└──────────────────────────────────────────────────────┘
```

---

## Section Design

### SECTION 1: Hero

**Concept**: Same kinetic energy as other pages — but warmer, more personal.

**Content**:
- Overline: `CONTACT`
- Headline line 1: `LET'S BUILD` (white)
- Headline line 2: `SOMETHING.` (low opacity — implied invitation)
- Subtext: "I typically respond within 24 hours. Whether you have a project in mind or just want to explore, I'm all ears."

**Visual treatment**:
- Full viewport hero (same pattern)
- OrganicBlob ambiance
- Floating ambient words at very low opacity: "Hello", "Bonjour", "Hola", "你好", "مرحبا" — drift slowly in different languages, suggesting global openness
- Grain overlay
- Kinetic headline word-by-word reveal
- Scroll cue (same pattern)

**Motion**:
- Floating language words drift at different speeds and opacities
- Headline parallaxes out on scroll

---

### SECTION 2: Contact Split — "The Conversation"

**Layout**: Two-column split. Left: context + channels. Right: form.

```
┌───────────────────────┬──────────────────────────────┐
│                       │                              │
│  LEFT RAIL (1 col)    │  FORM (2 col)                │
│                       │                              │
│  Status               │  Name ___________________    │
│  ● Available for work │                              │
│                       │  Email __________________    │
│  ──────────────────   │                              │
│                       │  Project type               │
│  Response time        │  [Web App] [Platform]       │
│  < 24 hours           │  [Consulting] [Other]       │
│                       │                              │
│  ──────────────────   │  Message ________________   │
│                       │  _________________________   │
│  Channels             │  _________________________   │
│  Email ↗              │                              │
│  LinkedIn ↗           │  [ SEND MESSAGE → ]          │
│  GitHub ↗             │                              │
│                       │                              │
└───────────────────────┴──────────────────────────────┘
```

**Left rail details**:
- Availability badge: green dot + "Available for new projects" (or "Limited availability" or "Booked out" — easily editable)
- Response time: "I reply within 24 hours"
- Preferred contact: direct email as fallback
- Social links (LinkedIn, GitHub)
- A small personal note: "I'm selective — I take on work I genuinely believe in. If we're a fit, I'll say so within the first message."

**Form design** — underline-only inputs (no boxes, feels editorial):
- **Name**: Single line, underline
- **Email**: Single line, underline
- **Project type**: Pill select — multiple choice pills (Web App, Mobile, Platform, Consulting, Other). Click to toggle.
- **Budget range** (optional): Pill select (Under $5k, $5k–$15k, $15k–$30k, $30k+, Let's talk)
- **Message**: Textarea, underline style, auto-growing
- **Submit button**: Full-width at bottom, with shimmer + arrow

**Form micro-interactions**:
- Label floats up on focus (floating label pattern)
- Underline animates in from left on focus
- Character count on message field (subtle, bottom right)
- Submit button fills on hover (left → right sweep)

**Validation**:
- Inline errors appear below fields
- Fields shake subtly on invalid submit attempt

---

### SUCCESS STATE

When form submits successfully, the form area transitions into a confirmation:

```
┌────────────────────────────────────────────────┐
│                                                │
│      ✓                                         │
│      Message received.                         │
│                                                │
│      "Thanks [Name]. I'll be in touch         │
│       within 24 hours."                        │
│                                                │
│      [Send another] [Back to gallery →]        │
│                                                │
└────────────────────────────────────────────────┘
```

**Motion**:
- Form fades + slides down
- Checkmark draws in (SVG path animation)
- Text staggers in

---

## Technical Implementation

### Files to Create

```
app/contact/
  page.tsx                  # Page wrapper

app/components/contact/
  ContactHero.tsx           # Hero with floating language words
  ContactForm.tsx           # Split layout — left rail + form
  FormSuccess.tsx           # Success state with SVG checkmark
```

### Form Handling

No backend needed yet — use `formspree.io` or `mailto:` fallback.
Structure the form so swapping in a real API route later is trivial.
Use controlled React state (`useState`) for all fields.

```tsx
const [form, setForm] = useState({
  name: "", email: "", type: "", budget: "", message: ""
});
const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
```

### Key Components

**FloatingLabel inputs**: Inline — no external library needed.
- Wrapper div with `position: relative`
- Label `position: absolute`, animates `top` and `fontSize` on focus/fill
- Input with transparent bg, underline border only

**PillSelect**: Inline component for project type / budget selection.
- Array of options rendered as pill buttons
- Selected pill highlights with border + slight bg

**AnimatePresence** for form ↔ success swap.

### CSS Additions

```css
.contact-split       { two-col grid, responsive }
.contact-form-field  { floating label input pattern }
.contact-pill-group  { flex-wrap pill selectors }
.contact-submit-btn  { full-width, shimmer fill }
```

---

## Visual Design Details

### Form Feel

- No card/box around the form — it lives in open space
- Underline-only inputs reinforce the editorial, minimal aesthetic
- Generous line-height, breathing room between fields
- Submit button: wide, not tall. Simple border. Fills white on hover (like a page turning).

### Left Rail Feel

- Availability dot: subtle pulse animation (same as `cta-pulse-ring` but smaller, green-tinted)
- Channel links: small arrowhead, hover underlines slide in from left
- The personal note is in a slightly smaller, italic-style font (Ubuntu 300 italic)

### Typography

- Labels: Ubuntu 300, 10px, 0.28em letter-spacing, uppercase
- Input values: Ubuntu 300, 16-18px
- Left rail headings: Ubuntu 300, 11px, 0.38em letter-spacing, all caps
- Personal note: Ubuntu 300, 13px, italic, rgba(255,255,255,0.38)

---

## Implementation Phases

### Phase 1: Hero
- [ ] `ContactHero.tsx` — floating language words, kinetic headline, scroll cue

### Phase 2: Contact Split
- [ ] `ContactForm.tsx` — left rail (availability, channels, note) + right form
- [ ] Floating label input pattern
- [ ] PillSelect component
- [ ] Form state management + basic validation

### Phase 3: Success State
- [ ] `FormSuccess.tsx` — SVG checkmark draw animation
- [ ] AnimatePresence swap between form and success

### Phase 4: Page & Polish
- [ ] `app/contact/page.tsx` — page wrapper, nav, SmoothScrollProvider
- [ ] Responsive: stack to single column on mobile
- [ ] CSS additions to globals.css
- [ ] Reduced motion support

---

## Success Metrics

The contact page should:
1. **Reduce friction** — as few fields as necessary, form feels effortless
2. **Build trust** — availability status, fast response promise, personal note
3. **Match brand** — same kinetic energy as the rest of the site
4. **Handle errors gracefully** — clear inline validation
5. **Delight on success** — the confirmation feels like the start of something
