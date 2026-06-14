# DESIGN_SYSTEM.md
## LearnAI Platform — Visual & UX Design System

---

## Design Philosophy

**Inspired by:** CopilotKit × Apple HIG × Linear  
**Core principle:** Structure over decoration. Every element earns its place.  
**Feel:** Light, calm, professional — approachable for kids, respected by professionals.  
**Tone:** Clean editorial confidence. Not sterile. Not playful. Precisely in between.

### The 5 Rules (never break these)

1. No text gradients — ever. Text is always a solid color.
2. No emojis — ever. Use Lucide icons only.
3. No dark backgrounds — page is always light.
4. No purple gradients on white — the cliché of AI design.
5. No generic card soup — every component has a clear structural purpose.

---

## Base Color Palette

### Page & Surface

```css
--bg-page:        #EEF2F9;    /* soft blue-grey — the CopilotKit page feel */
--bg-surface:     #FFFFFF;    /* cards, nav, elevated elements */
--bg-subtle:      #F5F7FC;    /* input fields, table rows, inactive states */
--bg-overlay:     rgba(255, 255, 255, 0.85); /* glassmorphism — backdrop blur */
```

### Text

```css
--text-primary:   #0D0D2B;    /* near-black navy — main headings, strong text */
--text-secondary: #3B3B5C;    /* body text, descriptions */
--text-tertiary:  #7B7B9D;    /* captions, metadata, disabled labels */
--text-inverse:   #FFFFFF;    /* text on dark backgrounds (CTA buttons) */
```

### Borders

```css
--border-light:   rgba(0, 0, 0, 0.06);
--border-default: rgba(0, 0, 0, 0.10);
--border-strong:  rgba(0, 0, 0, 0.18);
```

### Semantic

```css
--success:        #16A34A;
--success-bg:     #F0FDF4;
--error:          #DC2626;
--error-bg:       #FEF2F2;
--warning:        #D97706;
--warning-bg:     #FFFBEB;
```

### Global Accent (default — before topic theme is applied)

```css
--accent:         #5B5BD6;    /* indigo-purple, matches CopilotKit pill energy */
--accent-light:   #EDEDFC;
--accent-dark:    #3E3EAA;
--accent-text:    #1E1E6A;
```

---

## Topic Color System

The agent must return a `"theme"` field in every A2UI response.  
The `Renderer.tsx` sets `document.documentElement.dataset.theme = theme` on mount.  
This activates the correct `--accent` variables below.

Topic colors are used for:
- Left border accent stripe on LessonCard
- Active step indicator dot
- Progress bar fill
- Quiz option hover/selected state
- Flashcard flip border
- Diagram lines and chart fills
- Badge background

### Topic → Theme Table

| Topic | Theme Key | Accent | Light Tint | Dark |
|---|---|---|---|---|
| Science & Nature | `science` | `#0284C7` | `#E0F2FE` | `#075985` |
| Mathematics | `math` | `#4F46E5` | `#EEF2FF` | `#3730A3` |
| History & Geography | `history` | `#B45309` | `#FEF3C7` | `#92400E` |
| Language & Literature | `language` | `#BE185D` | `#FCE7F3` | `#9D174D` |
| Technology & CS | `tech` | `#059669` | `#ECFDF5` | `#047857` |
| Arts & Music | `arts` | `#D97706` | `#FEF9EC` | `#B45309` |
| Health & Biology | `health` | `#E11D48` | `#FFF1F2` | `#BE123C` |
| Philosophy & Social | `philosophy` | `#7C3AED` | `#F5F3FF` | `#6D28D9` |
| Business & Economics | `business` | `#0D9488` | `#F0FDFA` | `#0F766E` |
| Space & Astronomy | `space` | `#4338CA` | `#EEF2FF` | `#3730A3` |
| Default | `default` | `#5B5BD6` | `#EDEDFC` | `#3E3EAA` |

### CSS Variable Block Per Theme

```css
[data-theme="science"] {
  --accent:       #0284C7;
  --accent-light: #E0F2FE;
  --accent-mid:   #7DD3FC;
  --accent-dark:  #075985;
  --accent-text:  #0C4A6E;
}

[data-theme="math"] {
  --accent:       #4F46E5;
  --accent-light: #EEF2FF;
  --accent-mid:   #A5B4FC;
  --accent-dark:  #3730A3;
  --accent-text:  #1E1B4B;
}

[data-theme="history"] {
  --accent:       #B45309;
  --accent-light: #FEF3C7;
  --accent-mid:   #FCD34D;
  --accent-dark:  #92400E;
  --accent-text:  #78350F;
}

[data-theme="language"] {
  --accent:       #BE185D;
  --accent-light: #FCE7F3;
  --accent-mid:   #F9A8D4;
  --accent-dark:  #9D174D;
  --accent-text:  #831843;
}

[data-theme="tech"] {
  --accent:       #059669;
  --accent-light: #ECFDF5;
  --accent-mid:   #6EE7B7;
  --accent-dark:  #047857;
  --accent-text:  #064E3B;
}

[data-theme="arts"] {
  --accent:       #D97706;
  --accent-light: #FEF9EC;
  --accent-mid:   #FCD34D;
  --accent-dark:  #B45309;
  --accent-text:  #92400E;
}

[data-theme="health"] {
  --accent:       #E11D48;
  --accent-light: #FFF1F2;
  --accent-mid:   #FCA5A5;
  --accent-dark:  #BE123C;
  --accent-text:  #9F1239;
}

[data-theme="philosophy"] {
  --accent:       #7C3AED;
  --accent-light: #F5F3FF;
  --accent-mid:   #C4B5FD;
  --accent-dark:  #6D28D9;
  --accent-text:  #4C1D95;
}

[data-theme="business"] {
  --accent:       #0D9488;
  --accent-light: #F0FDFA;
  --accent-mid:   #5EEAD4;
  --accent-dark:  #0F766E;
  --accent-text:  #134E4A;
}

[data-theme="space"] {
  --accent:       #4338CA;
  --accent-light: #EEF2FF;
  --accent-mid:   #A5B4FC;
  --accent-dark:  #3730A3;
  --accent-text:  #1E1B4B;
}
```

---

## Typography

### Font Stack

```css
--font-display:  'Instrument Serif', Georgia, serif;
--font-heading:  'Bricolage Grotesque', sans-serif;
--font-body:     'DM Sans', sans-serif;
--font-label:    'DM Mono', monospace;   /* uppercase small labels — CopilotKit style */
```

> Google Fonts import:
> `Instrument+Serif`, `Bricolage+Grotesque:wght@400;500;600;700;800`,
> `DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500`,
> `DM+Mono:wght@400;500`

### Type Scale

```css
--text-xs:    11px;   /* line-height: 1.4 — mono labels, badges */
--text-sm:    13px;   /* line-height: 1.5 — captions, metadata */
--text-base:  15px;   /* line-height: 1.7 — body, explanations */
--text-md:    17px;   /* line-height: 1.5 — card titles */
--text-lg:    20px;   /* line-height: 1.4 — section headers */
--text-xl:    26px;   /* line-height: 1.3 — lesson title */
--text-2xl:   34px;   /* line-height: 1.2 — page hero heading */
--text-3xl:   52px;   /* line-height: 1.1 — landing display */
```

### Usage Rules

- **Page title / hero:** `--font-display`, `--text-2xl` or `--text-3xl`, `--text-primary`, weight 400
- **Section headers:** `--font-heading`, `--text-lg`, weight 700, `--text-primary`
- **Card titles:** `--font-heading`, `--text-md`, weight 600, `--text-primary`
- **Body text:** `--font-body`, `--text-base`, `--text-secondary`, weight 400
- **Small labels above headings (CopilotKit pill style):** `--font-label`, `--text-xs`, uppercase, letter-spacing 0.08em, `--accent-text`, background `--accent-light`, border-radius 999px, padding 4px 12px
- **Captions / metadata:** `--font-body`, `--text-sm`, `--text-tertiary`, weight 400

### Strictly Forbidden

- No gradient text (no `-webkit-background-clip: text`)
- No outlined/stroked text
- No text-shadow effects
- Do not use Inter, Roboto, or system-ui as primary fonts

---

## Navigation

Matches CopilotKit exactly:

```
Position:    sticky top, centered, floating
Background:  #FFFFFF
Border:      1px solid var(--border-light)
Border-radius: 16px
Padding:     12px 24px
Shadow:      0 2px 16px rgba(0, 0, 0, 0.06)
Max-width:   1100px
Margin:      16px auto 0
```

- Logo: `--font-heading`, weight 800, `--text-primary`
- Nav links: `--font-body`, `--text-sm`, weight 500, `--text-secondary`
- Primary CTA: black pill button (`background: #0D0D2B`, white text, border-radius: 999px, padding: 10px 20px)
- Secondary CTA: ghost button with border

---

## Component Specifications

### Card (Base)

```css
background:    var(--bg-surface);
border:        1px solid var(--border-light);
border-radius: 16px;
padding:       28px 32px;
box-shadow:    0 1px 2px rgba(0,0,0,0.04),
               0 4px 16px rgba(0,0,0,0.05);
transition:    box-shadow 0.2s ease, transform 0.2s ease;
```

Hover state (students + professionals):
```css
box-shadow:    0 2px 8px rgba(0,0,0,0.07),
               0 12px 32px rgba(0,0,0,0.08);
transform:     translateY(-2px);
```

### LessonCard

- White card, full content width (max 720px centered)
- Top-left: topic pill label (DM Mono, uppercase, accent color)
- Title in `--font-display`, large
- Left border accent stripe: `4px solid var(--accent)`, border-radius on left side only
- Step progress: small dots row at bottom (filled = accent, unfilled = border-default)
- Body text: `--font-body`, `--text-base`, `--text-secondary`, generous line-height

### InteractiveStep

- Each step is a bordered card section
- Inactive: collapsed to title only, muted opacity 0.5, cursor pointer
- Active: full height, accent left border glows softly with `box-shadow: inset 3px 0 0 var(--accent)`
- Reveal animation: CSS `max-height` transition from 0 → auto (use JS to set px value), `opacity` 0 → 1, duration 280ms ease
- "Continue" button: pill shape, `background: var(--accent)`, white text, no external shadow
- Icon before title: Lucide icon, 16px, `var(--accent)` color

### QuizCard

- White card, question in `--font-heading` weight 600
- Options: stacked `<button>` elements, full width, 48px min-height
- Option default: `border: 1.5px solid var(--border-default)`, border-radius 12px, bg `--bg-subtle`
- Option hover: `border-color: var(--accent)`, bg `var(--accent-light)`, transition 150ms
- Option selected: same as hover until submitted
- Correct: border `var(--success)`, bg `var(--success-bg)`, Lucide `Check` icon right side
- Wrong: border `var(--error)`, bg `var(--error-bg)`, Lucide `X` icon, horizontal shake 3px
- Never reveal correct answer until user submits
- Progress indicator top-right: "Question 2 of 5" in DM Mono, `--text-tertiary`

### FlashcardDeck

- Single centered card, fixed height (320px desktop, 260px mobile)
- CSS 3D flip on click: `transform: rotateY(180deg)`, `transform-style: preserve-3d`
- Front: term, centered, `--font-display`, `--text-xl`
- Back: definition, `--font-body`, `--text-base`, centered, `--text-secondary`
- Both sides: white bg, `var(--accent)` top border 3px, same shadow as base card
- Navigation arrows: Lucide `ChevronLeft` / `ChevronRight`, ghost icon buttons
- Progress: "3 / 10" pill, DM Mono, centered below card

### DiagramCard

- White card, title above in `--font-heading` weight 600
- Mermaid.js for: flowcharts, decision trees, timelines, mind maps
- Recharts for: bar charts, line graphs, pie charts, area charts
- Chart/diagram colors: use only `var(--accent)` and `var(--accent-mid)` as fills
- Background of chart area: `var(--bg-subtle)`
- Minimal grid, no axis noise, clean labels in DM Mono

### ProgressDashboard

- Two-column layout: left = topic rings, right = activity list
- Progress rings: SVG `stroke-dashoffset` animated circles, `var(--accent)` stroke
- Weak areas: Lucide `AlertCircle` icon + pill tag in `--warning` tint
- Strong areas: Lucide `CheckCircle2` icon + pill tag in `--success` tint
- Section headers: DM Mono uppercase label style
- No bar charts — rings, pills, and simple text stats only

### RewardBadge (kids persona only)

- Circle, 80px diameter
- Background: `var(--accent)` solid (not gradient)
- Lucide icon centered, white, 32px
- Label below: `--font-heading`, `--text-sm`, weight 600, `--text-primary`
- Award animation: scale 0 → 1.1 → 1.0 with spring easing, duration 400ms

### Topic Pill Label (reusable)

Used above headings — exactly like CopilotKit's "DEVELOPER" / "TEAM" pill:

```css
font-family:      var(--font-label);
font-size:        var(--text-xs);
text-transform:   uppercase;
letter-spacing:   0.08em;
color:            var(--accent-text);
background:       var(--accent-light);
border:           1px solid var(--accent-mid);
border-radius:    999px;
padding:          4px 12px;
display:          inline-flex;
align-items:      center;
gap:              6px;        /* for optional Lucide icon before text */
```

---

## Persona Adaptations

### Kids (`persona: "kid"`)

```css
--persona-radius:     24px;
--persona-body-size:  16px;
--persona-line-height: 1.8;
--persona-card-padding: 32px;
```

- Lesson language: short sentences, analogies, friendly tone (set by agent)
- Quiz options: min-height 56px, larger tap target
- No percentages shown — use star counts or collected items instead
- RewardBadge shown after every completed quiz
- Step reveal animation uses spring easing
- All icons: 20px (slightly larger)

### Students (`persona: "student"`)

```css
--persona-radius:     16px;
--persona-body-size:  15px;
--persona-line-height: 1.7;
--persona-card-padding: 28px;
```

- Standard layout, full content depth
- Progress shown as percentage + topic map
- Diagrams shown when agent includes them
- Flashcard deck always shown after quiz
- All hover animations enabled

### Professionals (`persona: "professional"`)

```css
--persona-radius:     10px;
--persona-body-size:  14px;
--persona-line-height: 1.6;
--persona-card-padding: 24px;
```

- Lesson is condensed (agent responsibility)
- Summary card shown before full content (expandable)
- Diagrams prioritized over prose
- No RewardBadge, no gamification elements
- Animations: page load fade only, everything else instant
- Dense layout, tighter spacing

---

## Motion & Animation

**Principle:** Animate meaning, not decoration.

### Easing Curves

```css
--ease-default:  cubic-bezier(0.25, 0.1, 0.25, 1.0);
--ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1.0);   /* kids only */
--ease-smooth:   cubic-bezier(0.4, 0.0, 0.2, 1.0);
--ease-out:      cubic-bezier(0.0, 0.0, 0.2, 1.0);
```

### Animation Reference Table

| Trigger | Effect | Duration | Persona |
|---|---|---|---|
| Page/card load | Staggered fade-up (translateY 12px → 0, opacity 0 → 1) | 300ms, 60ms stagger | All |
| Step reveal | max-height expand + opacity 0 → 1 | 280ms ease-out | All |
| Quiz option select | Border + bg color transition | 150ms | All |
| Quiz correct | Green tint + scale 1.0 → 1.02 → 1.0 | 220ms | All |
| Quiz wrong | Red tint + shake ±3px | 300ms | All |
| Flashcard flip | rotateY 180deg, preserve-3d | 380ms ease-smooth | All |
| Badge award | scale 0 → 1.1 → 1.0 | 400ms spring | Kids only |
| Progress ring | stroke-dashoffset 0 → value | 700ms ease-out | All |
| Button hover | translateY -1px + shadow deepen | 150ms | All |
| Card hover | translateY -2px + shadow deepen | 180ms | Students + Pro |

### What NOT to animate

- Text content changes
- Loading states under 400ms (just show content)
- Repeating / looping animations (except subtle pulse on active progress)
- Professionals: skip all except page load and quiz feedback

---

## Layout & Spacing

### Grid

```css
--max-width-content:  720px;    /* lesson, quiz, flashcards */
--max-width-wide:     960px;    /* dashboard, progress */
--max-width-nav:      1100px;   /* navigation bar */
--page-x-padding:     24px;     /* mobile */
--page-x-padding-lg:  48px;     /* desktop */
```

### Spacing Scale (8pt base)

```css
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  20px
--space-6:  24px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
```

### Vertical Rhythm

- Page top to nav: `--space-4`
- Nav to first content: `--space-12`
- Between section heading and cards: `--space-6`
- Between cards: `--space-5`
- Inside card between title and body: `--space-4`
- Between quiz options: `--space-3`
- Page bottom padding: `--space-20`

---

## shadcn/ui Usage Rules

Use shadcn as the base component layer. Override styles using the design tokens above.

| shadcn Component | Usage | Key Overrides |
|---|---|---|
| `Button` | CTAs, quiz submit, step continue | Border-radius 999px (pill), use `--accent` for primary |
| `Card` | LessonCard, QuizCard, DiagramCard | Override shadow, border, radius to match specs above |
| `Badge` | Topic pill labels, status indicators | Use topic accent colors, DM Mono font |
| `Progress` | Quiz progress, step counter | Use `--accent` for fill color |
| `Separator` | Section dividers | Use `--border-light` |
| `Skeleton` | Loading states | Subtle pulse, `--bg-subtle` |
| `Tooltip` | Info icons, term definitions | White bg, small DM Mono text |
| `Dialog` | Expanded explanations, help | White bg, `--border-light` border |

Never use shadcn default purple/violet color scheme — always replace with your `--accent` tokens.

---

## Icon System

**Library:** Lucide React only (`lucide-react` npm package)  
**Never use:** emojis, Font Awesome, Material Icons, Hero Icons

### Icon Size Scale

```css
--icon-xs:  12px   /* inline with text */
--icon-sm:  16px   /* labels, badges */
--icon-md:  20px   /* card actions, buttons */
--icon-lg:  24px   /* section icons */
--icon-xl:  32px   /* reward badges, empty states */
```

### Common Icon Mappings

| Context | Lucide Icon |
|---|---|
| Lesson / Learn | `BookOpen` |
| Quiz | `ClipboardList` |
| Flashcard | `Layers` |
| Diagram | `GitBranch` |
| Progress | `TrendingUp` |
| Science topic | `FlaskConical` |
| Math topic | `Calculator` |
| History topic | `Landmark` |
| Technology topic | `Cpu` |
| Language topic | `Languages` |
| Arts topic | `Palette` |
| Health topic | `Heart` |
| Space topic | `Telescope` |
| Business topic | `BarChart3` |
| Correct answer | `Check` |
| Wrong answer | `X` |
| Warning / weak area | `AlertCircle` |
| Strong area | `CheckCircle2` |
| Next step | `ChevronRight` |
| Back | `ChevronLeft` |
| Reward / badge | `Trophy` or `Star` |
| Settings / profile | `Settings` |

---

## A2UI Schema Requirements

Every agent response must include these top-level fields.  
`Renderer.tsx` uses them to set CSS data attributes before rendering any component.

```json
{
  "theme": "science",
  "persona": "student",
  "topic": "How Volcanoes Work",
  "components": [
    {
      "type": "LessonCard",
      "props": {
        "title": "What is a Volcano?",
        "topicLabel": "Science",
        "topicIcon": "FlaskConical",
        "steps": [
          { "title": "The core idea", "content": "..." },
          { "title": "How it works", "content": "..." }
        ]
      }
    },
    {
      "type": "DiagramCard",
      "props": {
        "title": "Volcano Cross-Section",
        "chartType": "mermaid",
        "data": "graph TD\n  Magma --> Chamber\n  Chamber --> Vent\n  Vent --> Eruption"
      }
    },
    {
      "type": "QuizCard",
      "props": {
        "question": "What causes a volcanic eruption?",
        "options": ["Wind pressure", "Magma buildup", "Earthquakes", "Ocean tides"],
        "correct": 1
      }
    }
  ]
}
```

### Renderer Logic (Renderer.tsx)

```tsx
useEffect(() => {
  document.documentElement.dataset.theme = schema.theme ?? 'default'
  document.documentElement.dataset.persona = schema.persona ?? 'student'
}, [schema.theme, schema.persona])

const componentMap: Record<string, React.FC<any>> = {
  LessonCard,
  DiagramCard,
  QuizCard,
  FlashcardDeck,
  ProgressDashboard,
  RewardBadge,
}

return (
  <div className="renderer">
    {schema.components.map((block, i) => {
      const Component = componentMap[block.type]
      if (!Component) return null
      return <Component key={i} {...block.props} />
    })}
  </div>
)
```

---

## Cursor Prompt Prefix

Paste this at the start of every Cursor UI session:

```
You are building a premium educational web app called LearnAI.
Design reference: CopilotKit.ai × Apple HIG × Linear.app

Strict rules:
- Page background: #EEF2F9 (soft blue-grey), cards are white (#FFFFFF)
- No text gradients ever. All text is solid color.
- No emojis. Use Lucide React icons only.
- No dark backgrounds on any page.
- No generic AI design patterns (no purple gradient on white, no card soup).
- Fonts: Instrument Serif (display/titles), Bricolage Grotesque (headings/UI),
  DM Sans (body), DM Mono (labels/badges/mono data)
- Use shadcn/ui as component base, override all colors with CSS variables
  from DESIGN_SYSTEM.md
- Topic accent color from data-theme attribute on <html>
- Persona adaptations from data-persona attribute on <html>
- Max content width 720px, centered
- shadcn/ui + Lucide React + Framer Motion for animations
- Use the exact easing curves and durations from DESIGN_SYSTEM.md
- Always include a DM Mono uppercase pill label above section headings
```