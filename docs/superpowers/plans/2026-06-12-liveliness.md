# Liveliness Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transplant the uploaded template's energy (typewriter line, tech orbit, breathing glows, gradient keyword) onto the existing turquoise brand so the site feels alive.

**Architecture:** Two new presentational components (`Typewriter`, `TechOrbit`) driven by new additive `config.js` fields; CSS keyframes in `index.css` for orbit/glow/breathing; small edits to `Hero/Projects/Services/Contact/App`. Every animation is gated on reduced motion (Framer `useReducedMotion` in JSX, `@media (prefers-reduced-motion: reduce)` in CSS).

**Tech Stack:** React 18, Vite, Tailwind v4, Framer Motion (existing), Vitest + RTL.

> Gates after every task: `npm run lint && npm test && npm run build` must be green.
> Commits scoped to explicit `Desktop/portfolio/...` paths (home-dir repo — never `git add -A`),
> branch `feat/landing-motion`. Prettier runs via `npm run format` before each commit.
> Test setup forces `matchMedia.matches=true` → components render their reduced (static) state
> in jsdom, which is what the smoke tests assert.

---

### Task 1: Typewriter line in the hero

**Files:**
- Modify: `src/config.js` (add `typedRoles`)
- Create: `src/components/Typewriter.jsx`
- Modify: `src/components/Hero.jsx` (render between H1 and tagline)
- Test: `src/components/__tests__/typewriter.test.jsx`

- [ ] **Step 1: Add `typedRoles` to config** — in `src/config.js`, after the `tagline` field:

```js
  // Hero'dagi typewriter qatori uchun ixtisosliklar (tartib bilan aylanadi)
  typedRoles: ['Telegram bots', 'RAG chatbots', 'automation pipelines', 'Flutter apps'],
```

- [ ] **Step 2: Write the failing test** — `src/components/__tests__/typewriter.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Typewriter from '../Typewriter';

// setup.js forces reduced motion → static first phrase, no timers.
describe('Typewriter', () => {
  it('renders the first phrase statically under reduced motion', () => {
    render(<Typewriter phrases={['Telegram bots', 'RAG chatbots']} />);
    expect(screen.getAllByText(/Telegram bots/).length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 3: Run it to verify it fails** — `npx vitest run src/components/__tests__/typewriter.test.jsx` → FAIL (module not found).

- [ ] **Step 4: Create `src/components/Typewriter.jsx`:**

```jsx
import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 1600;

// Terminal uslubidagi yozilib-o'chiriluvchi qator. Reduced motion: birinchi matn statik.
export default function Typewriter({ phrases }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || phrases.length === 0) return;
    const current = phrases[index];
    let t;
    if (!deleting) {
      if (len < current.length) t = setTimeout(() => setLen(len + 1), TYPE_MS);
      else t = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (len > 0) {
      t = setTimeout(() => setLen(len - 1), DELETE_MS);
    } else {
      setDeleting(false);
      setIndex((index + 1) % phrases.length);
    }
    return () => clearTimeout(t);
  }, [phrases, index, len, deleting, reduce]);

  if (phrases.length === 0) return null;
  const text = reduce ? phrases[0] : phrases[index].slice(0, len);

  return (
    <p className="mt-4 min-h-6 font-mono text-sm tracking-wide text-accent">
      <span aria-hidden="true" className="text-muted">
        &gt;{' '}
      </span>
      <span aria-hidden={reduce ? undefined : true}>{text}</span>
      {!reduce && <span className="sr-only">{phrases[0]}</span>}
      <span aria-hidden="true" className={reduce ? '' : 'animate-pulse'}>
        _
      </span>
    </p>
  );
}
```

- [ ] **Step 5: Wire into Hero** — in `src/components/Hero.jsx`, import
`import Typewriter from './Typewriter';` and insert between the closing `</motion.h1>` and
the tagline `<motion.p ...>`:

```jsx
        <motion.div {...item}>
          <Typewriter phrases={config.typedRoles} />
        </motion.div>
```

(The tagline's `mt-5` stays; the typewriter carries `mt-4` inside its own block.)

- [ ] **Step 6: Run tests** — `npm test` → 17+ tests pass (16 existing + new).
- [ ] **Step 7: Gates + commit**

```bash
npm run format && npm run lint && npm run build
git add src/config.js src/components/Typewriter.jsx src/components/Hero.jsx src/components/__tests__/typewriter.test.jsx
git commit -m "feat: add terminal-style typewriter line to hero"
```

---

### Task 2: Gradient keyword in the H1

**Files:**
- Modify: `src/config.js` (add `roleHighlight`)
- Modify: `src/components/Hero.jsx`

- [ ] **Step 1: Add to config** after `role`:

```js
  // H1'dagi gradient bilan ajratiladigan so'z (topilmasa oddiy ko'rinadi)
  roleHighlight: 'automation',
```

- [ ] **Step 2: Add the split renderer** — in `src/components/Hero.jsx`, above
`export default function Hero()`:

```jsx
// roleHighlight so'zini accent→sand gradient bilan bo'yaydi; topilmasa — oddiy matn.
function HighlightedRole() {
  const role = config.role.charAt(0).toUpperCase() + config.role.slice(1);
  const hl = config.roleHighlight;
  const i = hl ? role.toLowerCase().indexOf(hl.toLowerCase()) : -1;
  if (i === -1) return role;
  return (
    <>
      {role.slice(0, i)}
      <span className="bg-gradient-to-r from-accent to-sand bg-clip-text text-transparent">
        {role.slice(i, i + hl.length)}
      </span>
      {role.slice(i + hl.length)}
    </>
  );
}
```

Replace the H1 children `{config.role.charAt(0).toUpperCase() + config.role.slice(1)}` with
`<HighlightedRole />`.

- [ ] **Step 3: Gates + commit**

```bash
npm run format && npm run lint && npm test && npm run build
git add src/config.js src/components/Hero.jsx
git commit -m "feat: gradient-highlight the key word in the hero headline"
```

---

### Task 3: Breathing glow atmosphere

**Files:**
- Modify: `src/index.css` (keyframes + class)
- Modify: `src/components/Projects.jsx`, `src/components/Services.jsx`, `src/components/Contact.jsx`

- [ ] **Step 1: Add CSS** — in `src/index.css`, after the `.message-in` block (before the
reduced-motion media block):

```css
/* Seksiyalar orqasidagi sekin "nafas oluvchi" nurlar — sahifaga atmosfera beradi */
@keyframes glow-breathe {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.15);
  }
}

.glow-breathe {
  animation: glow-breathe 20s ease-in-out infinite;
}
```

and inside the existing `@media (prefers-reduced-motion: reduce)` block add:

```css
  .glow-breathe {
    animation: none;
    opacity: 0.5;
  }
```

- [ ] **Step 2: Projects glow** — in `src/components/Projects.jsx`, the section already has
no `relative`; change the section tag to add `relative` and insert the glow as first child:

```jsx
    <section id="projects" className="relative mx-auto max-w-5xl scroll-mt-20 px-5 pb-24">
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute -top-16 right-0 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />
```

- [ ] **Step 3: Services glow** — in `src/components/Services.jsx`, section gets `relative`
(keep existing classes) and first child:

```jsx
    <section id="services" className="relative scroll-mt-16 overflow-hidden border-y border-line bg-surface-2/60">
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute -left-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />
```

(`overflow-hidden` here is safe — this section has no shadows that need to escape, and it
guarantees the left-positioned glow can't leak; the banded background clips cleanly.)

- [ ] **Step 4: Contact glow** — in `src/components/Contact.jsx`, section gets `relative` and
first child (slightly stronger — closing CTA):

```jsx
    <section id="contact" className="relative mx-auto max-w-5xl scroll-mt-16 px-5 py-24">
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-[28rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
      />
```

- [ ] **Step 5: Overflow check** — `npm run dev` must already be running; in a browser (or
later in Task 5's Playwright pass) verify `document.documentElement.scrollWidth <= clientWidth`
at 1280 and 360.

- [ ] **Step 6: Gates + commit**

```bash
npm run format && npm run lint && npm test && npm run build
git add src/index.css src/components/Projects.jsx src/components/Services.jsx src/components/Contact.jsx
git commit -m "feat: add breathing glow atmosphere behind sections"
```

---

### Task 4: Tech-stack orbit section

**Files:**
- Modify: `src/config.js` (add `techStack`)
- Modify: `src/index.css` (orbit keyframes)
- Create: `src/components/TechOrbit.jsx`
- Modify: `src/App.jsx` (render between Services and Contact)
- Test: `src/components/__tests__/techorbit.test.jsx`

- [ ] **Step 1: Add to config** after `services`:

```js
  // Orbit seksiyasidagi texnologiyalar: ichki halqa birinchi 4 ta, tashqi halqa qolganlari
  techStack: [
    'python',
    'javascript',
    'telegram api',
    'flutter',
    'firebase',
    'react',
    'node.js',
    'openai api',
  ],
```

- [ ] **Step 2: Orbit CSS** — in `src/index.css`, after the `.glow-breathe` block:

```css
/* Tech-stack orbitasi: halqa aylanadi, chiplar teskari aylanib tik qoladi */
@keyframes orbit-spin {
  to {
    transform: rotate(360deg);
  }
}

.orbit-ring {
  animation: orbit-spin var(--orbit-duration, 60s) linear infinite;
}

.orbit-ring-reverse {
  animation-direction: reverse;
}

.orbit-chip {
  animation: orbit-spin var(--orbit-duration, 60s) linear infinite reverse;
}

.orbit-chip-reverse {
  animation-direction: normal;
}

.orbit-pause:hover .orbit-ring,
.orbit-pause:hover .orbit-chip {
  animation-play-state: paused;
}
```

and inside the reduced-motion media block add:

```css
  .orbit-ring,
  .orbit-chip {
    animation: none;
  }
```

- [ ] **Step 3: Write the failing test** — `src/components/__tests__/techorbit.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TechOrbit from '../TechOrbit';

describe('TechOrbit', () => {
  it('renders the heading and all tech chips', () => {
    render(<TechOrbit />);
    expect(screen.getByText('Tools I work with')).toBeInTheDocument();
    expect(screen.getByText('python')).toBeInTheDocument();
    expect(screen.getByText('openai api')).toBeInTheDocument();
  });
});
```

- [ ] **Step 4: Run it to verify it fails** — `npx vitest run src/components/__tests__/techorbit.test.jsx` → FAIL.

- [ ] **Step 5: Create `src/components/TechOrbit.jsx`:**

```jsx
import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, staggerAfter, viewportOnce } from '../lib/motion';

// Bitta halqa: chiplar aylana bo'ylab teng taqsimlanadi; halqa aylanadi,
// chip ichidagi matn teskari aylanib doim tik qoladi.
function Ring({ items, radiusVar, duration, reverse }) {
  return (
    <div
      className={`orbit-ring absolute inset-0 ${reverse ? 'orbit-ring-reverse' : ''}`}
      style={{ '--orbit-duration': duration }}
    >
      {items.map((name, i) => {
        const angle = (360 / items.length) * i;
        return (
          <div
            key={name}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `rotate(${angle}deg) translateX(var(${radiusVar})) rotate(${-angle}deg)`,
            }}
          >
            <span
              className={`orbit-chip ${reverse ? 'orbit-chip-reverse' : ''} block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted shadow-sm`}
              style={{ '--orbit-duration': duration }}
            >
              {name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function TechOrbit() {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : {
        variants: staggerAfter(0.1),
        initial: 'hidden',
        whileInView: 'visible',
        viewport: viewportOnce,
      };
  const inner = config.techStack.slice(0, 4);
  const outer = config.techStack.slice(4);

  return (
    <section className="mx-auto max-w-5xl px-5 py-24">
      <motion.div {...container}>
        <motion.h2
          variants={reduce ? undefined : fadeUp}
          className="text-center font-display text-2xl font-bold tracking-tight"
        >
          Tools I work with
        </motion.h2>
        <motion.div
          variants={reduce ? undefined : fadeUp}
          className="orbit-pause relative mx-auto mt-10 aspect-square w-full max-w-[34rem] [--r1:6.5rem] [--r2:10rem] sm:[--r1:9rem] sm:[--r2:14.5rem]"
        >
          {/* Orbit chiziqlari */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[13rem] w-[13rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/70 sm:h-[18rem] sm:w-[18rem]"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/40 sm:h-[29rem] sm:w-[29rem]"
          />
          {/* Markazdagi porlab turuvchi logo-sfera */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              aria-hidden="true"
              className="glow-breathe absolute -inset-6 rounded-full bg-accent/20 blur-2xl"
            />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-line bg-surface font-mono text-sm font-medium shadow-xl shadow-accent/15">
              <span className="text-accent">&lt;</span>
              {config.name.toLowerCase()}
              <span className="text-accent">/&gt;</span>
            </div>
          </div>
          <Ring items={inner} radiusVar="--r1" duration="45s" reverse={false} />
          <Ring items={outer} radiusVar="--r2" duration="70s" reverse />
        </motion.div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 6: Wire into App** — in `src/App.jsx` add
`import TechOrbit from './components/TechOrbit';` and render `<TechOrbit />` between
`<Services />` and `<Contact />`.

- [ ] **Step 7: Run tests** — `npm test` → all pass (18 total).
- [ ] **Step 8: Gates + commit**

```bash
npm run format && npm run lint && npm run build
git add src/config.js src/index.css src/components/TechOrbit.jsx src/App.jsx src/components/__tests__/techorbit.test.jsx
git commit -m "feat: add rotating tech-stack orbit section"
```

---

### Task 5: Visual verification + audits

**Files:** none (verification; small fixes allowed inline)

- [ ] **Step 1:** Dev server must be running (`npm run dev`, http://localhost:5173).
- [ ] **Step 2 (Playwright MCP):** at 1280×860 dark: typewriter cycles, gradient word
renders, orbit rotates with upright chips, glows breathe; screenshot full page.
- [ ] **Step 3:** repeat at 360×740 (orbit fits, chips legible, no overlap with section
edges) and light theme; screenshot each.
- [ ] **Step 4:** `scrollWidth <= clientWidth` at both widths (browser_evaluate).
- [ ] **Step 5:** Lighthouse:
`npx --yes lighthouse http://localhost:5173 --only-categories=accessibility --output=json --output-path=./lh-a11y.json --chrome-flags="--headless=new" --quiet`
→ score ≥ 95 (target 100). Delete `lh-a11y.json` after reading.
- [ ] **Step 6:** Fix anything found, re-screenshot, then final gates:
`npm run format && npm run lint && npm test && npm run build`.
- [ ] **Step 7:** Commit any fixes:
`git add <specific files>` + `git commit -m "fix: liveliness pass visual adjustments"`.

---

## Self-review notes

- Spec coverage: typewriter (T1), gradient word (T2), glows (T3), orbit (T4), verification +
  a11y (T5), `.gitignore` for template assets already committed with the spec. ✓
- `staggerAfter`, `fadeUp`, `viewportOnce` all exist in `src/lib/motion.js`. ✓
- jsdom reduced-motion stub makes both new tests deterministic. ✓
