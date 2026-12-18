# Siddhi Deshpande · Portfolio

Personal portfolio: a single-page React site with a small Supabase-backed admin area. Deployed on Vercel.

## Stack
- React 19 + Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, lucide-react
- Vercel functions in `api/` (`contact.js`, `medium.js`); Supabase for messages, content overrides, auth
- Vercel Analytics on public pages only

## Commands
- `npm run dev`: dev server at :5173 (also serves `api/` via a plugin in `vite.config.js`)
- `npm run build` / `npm run preview`
- No test suite; verify with `npm run build` plus a visual check.

## Layout
- `src/App.jsx`: section order (Hero → TechMarquee → About → Experience → Projects → Skills → Writing → Education → Contact)
- `src/components/sections/`: one file per page section
- `src/components/ui/`: shared primitives (`Section`, `Card`, `Button`, `Tag`, `Reveal`, `BrandIcons`)
- `src/components/layout/`: Navbar (with scroll-progress bar), Footer (with back-to-top), social, theme, resume
- `src/data/content.js`: default copy for every section; `src/data/site.js`: profile, links, nav
- `src/context/SiteData.jsx`: `useContent(key)` returns the admin-edited content, falling back to `content.js`
- `src/admin/`: `/admin` dashboard (reuses `Button`, `Card`, `ThemeToggle`; keep their props stable)
- `src/lib/contentSchema.js`: shape of admin-editable content; keep in sync with `content.js`
- `supabase/*.sql`: database schema and RLS

## Design system
- Colors are CSS variables in `src/index.css` (`--bg`, `--surface`, `--fg`, `--muted`, `--accent`, `--sage`, ...)
  exposed as Tailwind colors (`bg-surface`, `text-accent`, `shadow-soft`). Change colors only there.
- Warm "paper and ink" palette with a clay accent; light theme is the default, and dark is `<html class="dark">`.
- Pale washes `--wash-clay` / `--wash-sage` / `--wash-mist` (`bg-wash-*`, inks `text-accent` / `text-sage` / `text-mist`).
  Paint a full-width band with `<Section tone="clay|sage|mist">`; keep it to 2-3 bands (now: ticker, Projects, Contact).
- Text tokens are tuned to pass WCAG AA (4.5:1) on paper and every wash; re-check contrast if you change them.
- Fonts: `font-display` (Instrument Serif) for headings, Geist for body text.
- `Section` titles accept JSX; wrap the accent word in `<em>` to get the italic accent color.
- Animations go through `Reveal` / framer-motion; `MotionConfig reducedMotion="user"` must stay.

## Conventions
- Content belongs in `content.js` / `site.js`, not hard-coded in components (section intros: `sectionIntros`).
- A new admin-editable content key also needs adding to the `site_content` key check in `supabase/` SQL.
- Link-preview image: `scripts/og-image/og.html`, render steps in its header comment; output `public/og-image.png`
  (bump `?v=` on the og/twitter image URLs in `index.html` after replacing it).
- An empty link (`''`) hides the link or shows "Coming soon" (`hasLink` in `src/lib/links.js`).
- Never use the Supabase service_role key; see README "Security model".
