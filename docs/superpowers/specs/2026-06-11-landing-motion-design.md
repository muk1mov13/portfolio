# Landing page motion pass — design

**Date:** 2026-06-11
**Status:** Approved

## Goal

Make the portfolio landing page feel alive ("noticeably lively") to help convince an
Upwork/Fiverr client within 30 seconds. Add entrance, scroll, ambient, and interaction
motion using Framer Motion, while keeping the site's zero-clutter, token-driven design.

## Decisions

- **Library:** add `framer-motion` (chosen over a dependency-free CSS approach for spring
  physics and orchestration).
- **Intensity:** noticeably lively — includes ambient background motion in the hero, not
  just entrance reveals.
- **Single motion system:** migrate fully to Framer Motion and retire the existing
  `useReveal` hook + `.reveal` CSS, so the project has one motion system rather than two.
- **Accessibility:** every animation respects `prefers-reduced-motion` via Framer's
  `useReducedMotion`. Reduced motion → entrances render instantly, ambient loops freeze.

## Foundation

- Add `framer-motion` to `package.json`.
- Create `src/lib/motion.js` with shared, reusable variants so timing/easing live in one
  place:
  - `fadeUp` — opacity 0→1, y 18→0 (matches the current `.reveal` feel).
  - `staggerContainer` — orchestrates children with `staggerChildren`.
  - hover/tap presets — e.g. `cardHover` (lift + gentle scale), `tapPress`.
- Components import these variants rather than redefining inline.

## Per-section motion

1. **Hero — entrance:** on mount, stagger badge → headline → tagline → button row
   (fade + slide-up). The `BotDemo` panel slides in from the right with a slight
   scale/spring.
2. **Hero — ambient:** a slow-drifting, low-opacity accent glow/gradient blob behind the
   hero content. Uses the `accent` theme token so it reads correctly in light and dark.
   Continuous loop, frozen under reduced motion. Must not affect layout (absolutely
   positioned, `pointer-events: none`).
3. **Stats:** numbers count up from 0 to their value when the section scrolls into view
   (public repos, total stars, followers, years of experience). Counting is skipped (shows
   final value immediately) under reduced motion and while data is still loading.
4. **Projects & Services:** the section is a `staggerContainer` revealed on scroll
   (`whileInView`, once); cards animate in one-by-one. Each card gets `whileHover` lift +
   gentle scale, layered on top of the existing border-color hover.
5. **Buttons/CTAs:** subtle `whileTap` press feedback on primary CTAs (Hero, Contact).
6. **Contact:** same scroll-in stagger as the other sections for consistency.

## What stays unchanged

- `BotDemo` typing animation and bounce dots.
- Dark-mode color transition.
- Layout, structure, and all site copy.
- Color only via theme tokens (`bg`, `surface`, `accent`, etc.).
- GitHub data flow (`useGitHub`) and its `loading | ready | error` handling — motion must
  handle the case where `github` is null/loading.

## Out of scope (YAGNI)

- No router/page transitions.
- No scroll-jacking or full-page parallax.
- No redesign of layout, colors, or copy.
- No new sections.

## Cleanup

- Remove `src/hooks/useReveal.js` and the `.reveal` / `.reveal.is-visible` rules in
  `src/index.css` once all sections use Framer Motion. Keep the
  `@media (prefers-reduced-motion: reduce)` block's `scroll-behavior` reset.
- Update `CLAUDE.md`: the "Scroll animations: `useReveal` hook + `.reveal` CSS class" line
  becomes "Motion: Framer Motion; shared variants in `src/lib/motion.js`; reduced motion
  via `useReducedMotion`."

## Testing / verification

- No automated test runner exists in this project. Verify manually:
  - `npm run dev`, confirm hero entrance, ambient glow, scroll stagger, card hover, stat
    count-up, and tap feedback.
  - Toggle dark mode — ambient glow and all motion read correctly in both themes.
  - Enable "reduce motion" at the OS level — entrances are instant, ambient loop frozen,
    stats show final values, no layout shift.
  - `npm run build` succeeds.
