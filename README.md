# Ilhom — portfolio

Personal portfolio landing page. React + Vite + Tailwind CSS v4, with live GitHub integration.

## Quick start

```bash
npm install
npm run dev
```

## Configure

Edit `src/config.js` — set your GitHub username, links, and texts.
On GitHub, add the `portfolio` topic to repos you want featured on the site.

See `CLAUDE.md` for architecture details and conventions.

## Deploy

1. Copy `.env.example` → `.env.production` and set `VITE_SITE_URL` to your live URL (no trailing slash).
2. `npm run build` — OG meta tags get absolute URLs automatically.
3. Deploy `dist/` to Vercel/Netlify, or run `npx vercel` from this folder.

Optional: `npm run tag-topics` with `GITHUB_TOKEN` to add the `portfolio` topic to featured repos.
