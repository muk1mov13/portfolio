# Liveliness pass — template techniques on the turquoise brand

**Date:** 2026-06-12
**Status:** Approved (user: "to'g'ri davom et")

## Goal

The user uploaded a dark-purple Figma portfolio template (`src/template/`, PNG export) and
wants its *energy* — the site currently feels static/boring to them. Decision made with the
user: **keep the turquoise brand, light+dark themes, and token system; transplant the
template's liveliness techniques.** All four selected elements ship.

## Reference

`src/template/Portfolio.png` (full page), `Skills.png` (tech orbit), `Me.png` (avatar — not
adopted). The folder is design reference only: excluded from the production build (nothing
imports it) and **not committed to git** (~4 MB of PNGs; add `src/template` to `.gitignore`).

## Elements

### 1. Typewriter line (Hero)

- New component `src/components/Typewriter.jsx`: types/deletes through phrases with a
  blinking block cursor (`_`), mono font, accent color, `>` prefix. Pure JS timers
  (setTimeout/Interval) — no library.
- Sits between the H1 and the tagline. **H1 stays static** (SEO/screen readers).
- Phrases come from a new `config.typedRoles` array:
  `['Telegram bots', 'RAG chatbots', 'automation pipelines', 'Flutter apps']`.
- A11y: container is `aria-hidden="true"`; an `sr-only` static span lists the first phrase.
- Reduced motion (`useReducedMotion`): renders the first phrase statically, cursor static.
- Sizing: reserve height (`min-h`) so typing doesn't cause layout shift.

### 2. Tech-stack orbit (new section)

- New component `src/components/TechOrbit.jsx`, placed in `App.jsx` between `Services`
  and `Contact`. Section heading: "Tools I work with" (mono kicker style consistent with
  other sections).
- Center: the `<ilhom />` wordmark inside a glowing accent sphere (CSS radial gradient +
  blur ring).
- Two orbital rings (`border border-line rounded-full`), 8 inline-SVG tech icons positioned
  on them, rings rotate slowly via CSS keyframes (40s / 60s, opposite directions); each icon
  counter-rotates to stay upright. Icons + labels come from `config.techStack`
  (name + svg key), icon SVGs live in the component (like `Services.jsx` icons object).
- Hover on the section slows rotation (CSS `animation-play-state` on hover is enough).
- Reduced motion: no rotation — icons rest in their positions.
- Mobile 360px: orbit scales down (fixed aspect square, `max-w`), or falls back to a simple
  icon grid below `sm` if the circle gets cramped — decide in implementation by screenshot.

### 3. Breathing glow atmosphere

- New `.glow-breathe` CSS (index.css): `@keyframes` scaling/opacity cycle (~20s,
  ease-in-out, infinite). Reduced motion: animation off, static at low opacity.
- Placement (all `aria-hidden`, `pointer-events-none`, `-z-10`, token colors):
  - Projects: right edge, accent.
  - Services: left edge, accent.
  - Contact: centered behind the card, accent (slightly stronger — closing CTA).
  - Hero keeps its existing drifting glow (unchanged).
- Light theme: same elements, lower opacity (`dark:` variants where needed).
- Constraint: no horizontal scroll (left/top overflow only or parent `relative` with safe
  insets — re-verify with scrollWidth check), contrast untouched (glows sit behind content
  at low opacity; Lighthouse a11y must stay 100).

### 4. Gradient keyword in H1

- New `config.roleHighlight: 'automation'`. `Hero.jsx` splits `config.role` on that
  substring (case-insensitive, first match) and wraps it in a span with
  `bg-gradient-to-r from-accent to-sand bg-clip-text text-transparent`.
- If the substring is missing, render the plain role — no crash, no empty span.

## Constraints

- No new dependencies. Token values unchanged. Copy: new config fields are additive
  (`typedRoles`, `roleHighlight`, `techStack`); existing copy untouched.
- All animation gated on reduced motion (Framer's `useReducedMotion` in components,
  `@media (prefers-reduced-motion: reduce)` in CSS).
- Tests stay green; add smoke tests for `Typewriter` (reduced path renders first phrase)
  and `TechOrbit` (heading renders).
- Lint/format/build gates after each chunk; commits scoped to `Desktop/portfolio/...` on
  `feat/landing-motion`.

## Verification

1. `npm run lint && npm test && npm run build` green.
2. Playwright screenshots 1280/360 × dark/light; check: typewriter cycles, orbit rotates,
   glows breathe, gradient word renders; no horizontal scroll.
3. Lighthouse accessibility re-run — must stay ≥ 95 (target 100).
4. User eyeballs http://localhost:5173.
