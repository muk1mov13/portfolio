# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Portfolio landing page

Freelance portfolio site for Ilhom — AI bots & automation developer. Target audience: Upwork/Fiverr clients. The site must convince a client within 30 seconds and route them to Telegram/email.

## Stack

- React 18 + Vite 5 (JavaScript, no TypeScript)
- Tailwind CSS v4 via `@tailwindcss/vite` plugin — theme tokens live in `src/index.css` under `@theme inline`, light/dark values as CSS variables on `:root` / `.dark`
- No router — single page with anchor navigation
- No backend — GitHub data fetched client-side from the public REST API

## Key conventions

- All personal data, links, and copy live in `src/config.js`. Never hardcode personal info in components.
- GitHub integration: `src/hooks/useGitHub.js`. Featured projects = repos with the `portfolio` topic on GitHub (fallback: top by stars). Results cached in localStorage for 1 hour (`gh-cache-v1` key). No token — unauthenticated REST API (60 req/h is enough with caching).
- Dark mode: `dark` class on `<html>`, toggled in `Navbar.jsx`, persisted in localStorage, bootstrapped by inline script in `index.html` to avoid flash. `theme-color` meta updates on toggle.
- Motion: Framer Motion. Shared variants live in `src/lib/motion.js`; each animated section reads `useReducedMotion()` and renders static/instant when motion is off.
- Design system: colors only via theme tokens (`bg`, `surface`, `surface-2`, `line`, `ink`, `muted`, `accent`, `accent-soft`, `sand`). Fonts: `font-display` (Space Grotesk) for headings, `font-body` (IBM Plex Sans) for text, `font-mono` (JetBrains Mono) for labels/code. Site copy is in English (international clients).
- Signature element: `BotDemo.jsx` — auto-typing chat in the hero demonstrating a RAG bot. Keep it lightweight, no chat libraries.
- Profile images: Hero uses `src/assets/profile-512.jpg`; Contact CTA uses `src/assets/profile_2.png` (larger).
- Code comments are written in Uzbek; user-facing site copy is English. Match that when editing.
- Tooling: ESLint flat config (`eslint.config.js`) with `react`, `react-hooks` (classic `rules-of-hooks` + `exhaustive-deps` only), `react-refresh`, and `jsx-a11y`; Prettier (`.prettierrc`) tuned to the existing style (single quotes, semicolons, width 100). Keep decorative SVGs/elements `aria-hidden`.
- Tests: Vitest + React Testing Library (jsdom). `src/test/setup.js` polyfills `matchMedia` (forces the reduced-motion path) and `IntersectionObserver`. Tests live next to source (`*.test.jsx`) and in `src/components/__tests__/`.

## Data flow

`App.jsx` is the single composition root: it calls `useGitHub()` once and passes `github` + `status` (`loading` | `ready` | `error`) down to `Stats` and `Projects`. The hook returns `{ publicRepos, followers, totalStars, featured }`. Components must handle all three statuses.

## Deploy / OG meta

- Set `VITE_SITE_URL` in production (see `.env.example`) — Vite `transformIndexHtml` injects absolute `og:url`, `canonical`, and `og:image` URLs at build time.
- Static assets in `public/`: `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg`.
- Deploy: `vercel.json` included; or `npm run build` → serve `dist/` on any static host.

## GitHub portfolio topics

Run `npm run tag-topics` with `GITHUB_TOKEN` (repo scope) to add the `portfolio` topic to featured repos. See `scripts/tag-portfolio-topics.mjs`.

## Contact form

Optional Web3Forms integration: set `config.contactForm.accessKey` or `VITE_CONTACT_FORM_KEY`. Form hidden until a key is configured.

## Commands

```
npm install        # install deps
npm run dev        # Vite dev server
npm run build      # production build to dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint (flat config)
npm run format     # Prettier write; format:check for verify-only
npm test           # Vitest run once; test:watch for watch mode
npm run tag-topics # add portfolio topic to GitHub repos (needs GITHUB_TOKEN)
```

## TODO / next steps

- [x] Wire GitHub data — `githubUser` set to `muk1mov13`
- [x] Contact links in `config.js` (telegram, upwork, email)
- [x] OG image + favicon in `public/`
- [x] Stats: public repos, stars, followers, years
- [x] Project detail modals (`projectDetails` in config + `ProjectModal.jsx`)
- [x] Testimonials section
- [x] Contact form scaffold (Web3Forms — add access key to enable)
- [x] Contact profile image (`profile_2.png`, enlarged)
- [ ] Run `npm run tag-topics` with `GITHUB_TOKEN` (or tag repos manually on GitHub)
- [ ] Set `VITE_SITE_URL` on deploy host
- [ ] Optional: GitHub contribution graph
- [ ] Optional: Vite 8 upgrade (needs `@vitejs/plugin-react` v5+; deferred — Vite 5 is stable)
