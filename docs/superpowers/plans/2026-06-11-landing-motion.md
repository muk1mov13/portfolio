# Landing Page Motion Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the portfolio landing page feel noticeably lively by adding Framer Motion entrance, scroll, ambient, and interaction motion, while keeping the token-driven design and full reduced-motion support.

**Architecture:** Add `framer-motion`. Centralize all variants/easing in `src/lib/motion.js`. Each section reads `useReducedMotion()` and renders animations only when motion is allowed (instant/static otherwise). Migrate every section off the old `useReveal`/`.reveal` system so there is a single motion system. Per-component: Hero gets a mount-time staggered entrance + a continuously drifting ambient glow + a sliding BotDemo panel; Stats counts numbers up on scroll-in; Projects/Services/Contact reveal as staggered scroll-in containers; cards lift on hover; primary CTAs give tap feedback.

**Tech Stack:** React 18, Vite, Tailwind CSS v4, Framer Motion (new).

> **No test runner exists in this repo.** There is no Vitest/Jest/ESLint. The per-task verification gate is `npm run build` (must compile) plus a quick manual check in `npm run dev`. Do not invent a test command.

---

### Task 1: Install Framer Motion and create shared motion variants

**Files:**
- Modify: `package.json` (adds the dependency)
- Create: `src/lib/motion.js`

- [ ] **Step 1: Install the dependency**

Run: `npm install framer-motion`
Expected: `package.json` `dependencies` now lists `framer-motion`, install completes without errors.

- [ ] **Step 2: Create the shared variants module**

Create `src/lib/motion.js` with this exact content:

```js
// Shared Framer Motion variants — keeps timing/easing consistent across the site.
// Each animated section reads useReducedMotion() and skips these when motion is off.

const EASE_OUT = [0.22, 1, 0.36, 1];

// Fade + rise. Used by individual items and as the child variant inside staggers.
export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

// Panel sliding in from the right (Hero BotDemo).
export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

// Orchestrates direct motion children: they animate in sequence.
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

// Hover lift for cards (applied via whileHover="hover").
export const cardHover = {
  hover: { y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } },
};

// Press feedback for buttons (applied via whileTap).
export const tapPress = { scale: 0.96 };

// Viewport config for scroll-triggered reveals: fire once, a bit before fully visible.
export const viewportOnce = { once: true, amount: 0.2 };
```

- [ ] **Step 3: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds, no module-resolution errors for `framer-motion`.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json src/lib/motion.js
git commit -m "feat: add framer-motion and shared motion variants"
```

---

### Task 2: Animate the Hero (staggered entrance, sliding BotDemo, tap feedback)

**Files:**
- Modify: `src/components/Hero.jsx`

- [ ] **Step 1: Replace Hero.jsx with the animated version**

Replace the entire contents of `src/components/Hero.jsx` with:

```jsx
import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, slideInRight, staggerContainer, tapPress } from '../lib/motion';
import BotDemo from './BotDemo';

export default function Hero() {
  const reduce = useReducedMotion();
  // When reduced motion is on: no stagger, no slide — render at final state instantly.
  const container = reduce ? {} : { variants: staggerContainer, initial: 'hidden', animate: 'visible' };
  const item = reduce ? {} : { variants: fadeUp };
  const panel = reduce ? {} : { variants: slideInRight, initial: 'hidden', animate: 'visible' };

  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-2 md:pt-20"
    >
      <motion.div {...container}>
        <motion.span
          {...item}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          available for new projects
        </motion.span>
        <motion.h1 {...item} className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          {config.role.charAt(0).toUpperCase() + config.role.slice(1)}
        </motion.h1>
        <motion.p {...item} className="mt-4 max-w-md text-base leading-relaxed text-muted">
          {config.tagline}
        </motion.p>
        <motion.div {...item} className="mt-7 flex flex-wrap gap-3">
          <motion.a
            href="#projects"
            whileTap={reduce ? undefined : tapPress}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            View my work
          </motion.a>
          <motion.a
            href={config.links.upwork}
            target="_blank"
            rel="noreferrer"
            whileTap={reduce ? undefined : tapPress}
            className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Upwork profile
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div {...panel}>
        <BotDemo />
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 3: Manually verify in the dev server**

Run: `npm run dev`, open the local URL.
Expected: on load, the badge → headline → tagline → buttons fade/rise in sequence; the bot demo panel slides in from the right; pressing a CTA gives a slight shrink.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.jsx
git commit -m "feat: animate hero entrance with staggered reveal and sliding demo"
```

---

### Task 3: Add the ambient drifting glow behind the hero

**Files:**
- Modify: `src/components/Hero.jsx`

- [ ] **Step 1: Add `overflow-hidden` to the hero section**

In `src/components/Hero.jsx`, change the `<section>` className from:

```jsx
      className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-2 md:pt-20"
```

to:

```jsx
      className="relative mx-auto grid max-w-5xl items-center gap-10 overflow-hidden px-5 pb-16 pt-14 md:grid-cols-2 md:pt-20"
```

- [ ] **Step 2: Render the ambient glow as the first child of the section**

In `src/components/Hero.jsx`, immediately after the opening `<section ...>` tag (before `<motion.div {...container}>`), insert:

```jsx
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, -24, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
```

- [ ] **Step 3: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 4: Manually verify in the dev server**

Run: `npm run dev`.
Expected: a soft accent-colored glow drifts slowly behind the hero text; it does not block clicks and does not cause horizontal scroll. Toggle dark mode — the glow reads correctly in both themes.

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.jsx
git commit -m "feat: add drifting ambient glow behind hero"
```

---

### Task 4: Stats — count numbers up on scroll-in and stagger the cards

**Files:**
- Modify: `src/components/Stats.jsx`

- [ ] **Step 1: Replace Stats.jsx with the animated version**

Replace the entire contents of `src/components/Stats.jsx` with:

```jsx
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, animate } from 'framer-motion';
import { config } from '../config';
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion';

// Counts from 0 up to `value` the first time it scrolls into view.
function CountUp({ value, suffix = '' }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function Stat({ label, children }) {
  return (
    <motion.div variants={fadeUp} className="rounded-xl bg-surface px-4 py-5 text-center">
      <p className="font-display text-2xl font-bold text-ink">{children}</p>
      <p className="mt-1 font-mono text-xs text-muted">{label}</p>
    </motion.div>
  );
}

export default function Stats({ github, status }) {
  const reduce = useReducedMotion();
  const ready = status === 'ready';
  // Numeric value once ready, em dash while loading/unavailable.
  const num = (v) => (ready && typeof v === 'number' ? <CountUp value={v} /> : '—');

  const container = reduce
    ? {}
    : { variants: staggerContainer, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce };

  return (
    <section className="mx-auto max-w-5xl px-5 pb-16">
      <motion.div
        {...container}
        className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-2 p-3 sm:grid-cols-4"
      >
        <Stat label="public repos">{num(github?.publicRepos)}</Stat>
        <Stat label="github stars">{num(github?.totalStars)}</Stat>
        <Stat label="followers">{num(github?.followers)}</Stat>
        <Stat label="years coding">
          {reduce ? `${config.yearsExperience}+` : <CountUp value={config.yearsExperience} suffix="+" />}
        </Stat>
      </motion.div>
      {status === 'error' && (
        <p className="mt-2 text-center font-mono text-xs text-muted">
          GitHub stats unavailable right now — try refreshing.
        </p>
      )}
    </section>
  );
}
```

- [ ] **Step 2: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds, no remaining import of `useReveal` in this file.

- [ ] **Step 3: Manually verify in the dev server**

Run: `npm run dev`, scroll to the stats row.
Expected: the four stat cards stagger in; the numeric values count up from 0 to their final value; "years coding" ends with `+`; while GitHub data is still loading the value shows `—`.

- [ ] **Step 4: Commit**

```bash
git add src/components/Stats.jsx
git commit -m "feat: count stats up on scroll and stagger stat cards"
```

---

### Task 5: Projects — staggered scroll reveal and card hover lift

**Files:**
- Modify: `src/components/Projects.jsx`

- [ ] **Step 1: Replace Projects.jsx with the animated version**

Replace the entire contents of `src/components/Projects.jsx` with:

```jsx
import { motion, useReducedMotion } from 'framer-motion';
import { cardHover, fadeUp, staggerContainer, viewportOnce } from '../lib/motion';

function ProjectCard({ repo, reduce }) {
  return (
    <motion.article
      // Spread merges entrance keys (hidden/visible, driven by the parent stagger
      // container's whileInView label) with the `hover` key used by whileHover.
      variants={reduce ? undefined : { ...fadeUp, ...cardHover }}
      whileHover={reduce ? undefined : 'hover'}
      className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
    >
      <div className="flex items-start justify-between">
        <h3 className="font-mono text-sm font-medium text-ink">{repo.name}</h3>
        <span className="flex items-center gap-1 font-mono text-xs text-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
          </svg>
          {repo.stars}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {repo.description || 'No description yet.'}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {repo.language && (
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent">
            {repo.language}
          </span>
        )}
        {repo.topics.slice(0, 3).map((topic) => (
          <span key={topic} className="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-muted">
            {topic}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-4 border-t border-line pt-3 font-mono text-xs">
        <a href={repo.url} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
          source →
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noreferrer" className="text-accent transition-opacity hover:opacity-80">
            live demo →
          </a>
        )}
      </div>
    </motion.article>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-line bg-surface p-5">
      <div className="h-4 w-2/3 rounded bg-surface-2" />
      <div className="mt-3 h-3 w-full rounded bg-surface-2" />
      <div className="mt-2 h-3 w-4/5 rounded bg-surface-2" />
      <div className="mt-5 h-5 w-20 rounded-full bg-surface-2" />
    </div>
  );
}

export default function Projects({ github, status }) {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : { variants: staggerContainer, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce };

  return (
    <section id="projects" className="mx-auto max-w-5xl px-5 pb-20">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-bold tracking-tight">Selected projects</h2>
        <span className="font-mono text-xs text-muted">live from GitHub</span>
      </div>
      <motion.div {...container} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {status === 'loading' && [1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        {status === 'ready' &&
          github.featured.map((repo) => <ProjectCard key={repo.name} repo={repo} reduce={reduce} />)}
        {status === 'error' && (
          <p className="col-span-full text-sm text-muted">
            Could not load projects from GitHub right now.
          </p>
        )}
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds, no remaining import of `useReveal` in this file.

- [ ] **Step 3: Manually verify in the dev server**

Run: `npm run dev`, scroll to Selected projects.
Expected: project cards reveal one-by-one as the section enters view; hovering a card lifts it slightly (spring) while keeping the existing accent border on hover.

- [ ] **Step 4: Commit**

```bash
git add src/components/Projects.jsx
git commit -m "feat: stagger project cards on scroll with hover lift"
```

---

### Task 6: Services — staggered scroll reveal and card hover lift

**Files:**
- Modify: `src/components/Services.jsx`

- [ ] **Step 1: Replace Services.jsx with the animated version**

Replace the entire contents of `src/components/Services.jsx` with:

```jsx
import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { cardHover, fadeUp, staggerContainer, viewportOnce } from '../lib/motion';

const icons = {
  bot: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V5m0 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
      <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  automation: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 3 4 14h6l-1 7 9-11h-6l1-7z" />
    </svg>
  ),
  app: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="2" width="10" height="20" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  ),
};

export default function Services() {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : { variants: staggerContainer, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce };

  return (
    <section id="services" className="border-y border-line bg-surface-2/60">
      <div className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="font-display text-2xl font-bold tracking-tight">What I build</h2>
        <motion.div {...container} className="mt-6 grid gap-4 md:grid-cols-3">
          {config.services.map((service) => (
            <motion.div
              key={service.title}
              variants={reduce ? undefined : { ...fadeUp, ...cardHover }}
              whileHover={reduce ? undefined : 'hover'}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                {icons[service.icon]}
              </div>
              <h3 className="mt-4 font-display text-lg font-medium">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds, no remaining import of `useReveal` in this file.

- [ ] **Step 3: Manually verify in the dev server**

Run: `npm run dev`, scroll to What I build.
Expected: the three service cards stagger in; hovering lifts a card slightly.

- [ ] **Step 4: Commit**

```bash
git add src/components/Services.jsx
git commit -m "feat: stagger service cards on scroll with hover lift"
```

---

### Task 7: Contact — staggered scroll reveal and CTA tap feedback

**Files:**
- Modify: `src/components/Contact.jsx`

- [ ] **Step 1: Replace Contact.jsx with the animated version**

Replace the entire contents of `src/components/Contact.jsx` with:

```jsx
import { motion, useReducedMotion } from 'framer-motion';
import { config } from '../config';
import { fadeUp, staggerContainer, tapPress, viewportOnce } from '../lib/motion';

export default function Contact() {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : { variants: staggerContainer, initial: 'hidden', whileInView: 'visible', viewport: viewportOnce };
  const item = reduce ? {} : { variants: fadeUp };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20">
      <motion.div
        {...container}
        className="rounded-3xl border border-line bg-surface p-8 text-center md:p-14"
      >
        <motion.p {...item} className="font-mono text-xs text-accent">
          got a project in mind?
        </motion.p>
        <motion.h2 {...item} className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Let's build it together
        </motion.h2>
        <motion.p {...item} className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Tell me what you need — I'll reply within a few hours with honest feedback on scope, timeline, and cost.
        </motion.p>
        <motion.div {...item} className="mt-7 flex flex-wrap justify-center gap-3">
          <motion.a
            href={config.links.telegram}
            target="_blank"
            rel="noreferrer"
            whileTap={reduce ? undefined : tapPress}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            Message on Telegram
          </motion.a>
          <motion.a
            href={config.links.email}
            whileTap={reduce ? undefined : tapPress}
            className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Send an email
          </motion.a>
        </motion.div>
      </motion.div>

      <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {config.name} · Tashkent, Uzbekistan
        </p>
        <div className="flex gap-5 font-mono text-xs">
          <a href={config.links.github} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
            github
          </a>
          <a href={config.links.upwork} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
            upwork
          </a>
          <a href={config.links.telegram} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
            telegram
          </a>
        </div>
      </footer>
    </section>
  );
}
```

- [ ] **Step 2: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds, no remaining import of `useReveal` in this file.

- [ ] **Step 3: Manually verify in the dev server**

Run: `npm run dev`, scroll to the contact card.
Expected: the contact card's heading/text/buttons stagger in; pressing a CTA gives a slight shrink. The footer is static.

- [ ] **Step 4: Commit**

```bash
git add src/components/Contact.jsx
git commit -m "feat: stagger contact card on scroll with cta tap feedback"
```

---

### Task 8: Remove the old reveal system and update docs

**Files:**
- Delete: `src/hooks/useReveal.js`
- Modify: `src/index.css` (remove `.reveal` rules)
- Modify: `CLAUDE.md` (update the motion convention line)

- [ ] **Step 1: Confirm nothing still imports useReveal**

Run: `git grep -n useReveal -- src`
Expected: no output (all five former consumers were migrated in Tasks 4–7). If anything prints, migrate that file before continuing.

- [ ] **Step 2: Delete the hook**

Run: `git rm src/hooks/useReveal.js`
Expected: file removed.

- [ ] **Step 3: Remove the `.reveal` rules from `src/index.css`**

Delete these two blocks (lines currently at 60–69):

```css
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: none;
}
```

Then, inside the existing `@media (prefers-reduced-motion: reduce)` block, remove the now-orphaned `.reveal` rule so the block reads exactly:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

Leave the rest of `index.css` (theme tokens, body, `::selection`) unchanged.

- [ ] **Step 4: Update the motion convention line in `CLAUDE.md`**

In `CLAUDE.md`, replace this line:

```
- Scroll animations: `useReveal` hook + `.reveal` CSS class. Respect `prefers-reduced-motion` (already handled in CSS and BotDemo).
```

with:

```
- Motion: Framer Motion. Shared variants live in `src/lib/motion.js`; each animated section reads `useReducedMotion()` and renders static/instant when motion is off. No `useReveal`/`.reveal` system anymore.
```

- [ ] **Step 5: Verify the build compiles**

Run: `npm run build`
Expected: build succeeds with no references to the deleted hook or removed CSS class.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "refactor: remove legacy useReveal/.reveal system and update docs"
```

---

### Task 9: Full manual verification pass

**Files:** none (verification only)

- [ ] **Step 1: Production build**

Run: `npm run build`
Expected: succeeds.

- [ ] **Step 2: Preview the production build**

Run: `npm run preview`, open the local URL.
Expected: hero entrance stagger, sliding bot panel, drifting ambient glow, stats count-up, staggered project/service/contact reveals, card hover lift, CTA tap feedback — all present.

- [ ] **Step 3: Dark mode check**

Toggle the theme via the navbar button.
Expected: ambient glow and all motion read correctly in both light and dark; no color regressions.

- [ ] **Step 4: Reduced-motion check**

Enable "reduce motion" at the OS level (Windows: Settings → Accessibility → Visual effects → Animation effects off), reload the preview.
Expected: entrances are instant (no slide/stagger), the ambient glow is not rendered, stats show final values immediately, no layout shift, and the page is fully usable.

- [ ] **Step 5: No-regression check**

Confirm BotDemo typing animation still runs, GitHub stats/projects still load, and there is no horizontal scrollbar introduced by the glow.

This task has no commit (verification only). If any check fails, return to the relevant task.
```
