# siddhi.ai — Personal Website

Futuristic personal site built with **Next.js 15 + Tailwind CSS**, ready to deploy free on **Vercel**.

## Update content (the only file you usually edit)

All text, links, services and projects live in **`data/site.ts`**.
Edit it, save, then:

```bash
git add .
git commit -m "update content"
git push
```

Vercel redeploys automatically in about a minute.

### Placeholders to fill in (`data/site.ts`)
- `youtube` and `instagram` links
- AI Recruitment Copilot description
- AI Customer Support Platform repo link

## Run locally

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel (free)

1. Create a new repository on GitHub (e.g. `siddhi-portfolio`).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/siddhivmd/siddhi-portfolio.git
   git push -u origin main
   ```
3. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, pick the repo, click **Deploy**.
4. Your site is live at `your-project.vercel.app`. Add a custom domain later under Project Settings → Domains.

## Make the contact form send emails (free)

Without setup, the form opens the visitor's email app pre-filled with their message.
To receive messages directly:

1. Create a free form at https://formspree.io and copy its ID (the part after `/f/`).
2. In Vercel: Project Settings → Environment Variables → add `NEXT_PUBLIC_FORMSPREE_ID` with that ID.
3. Redeploy.

For local testing, copy `.env.example` to `.env.local` and fill it in.

## Project structure

```
app/            layout, page, global styles + animations, favicon
components/     one file per section (Hero, About, Services, ...)
components/Character.tsx   your animated mascot (SVG)
data/site.ts    all editable content
```

## Change the glow color

Edit `--acc` in `app/globals.css` and the `cyan.glow` value in `tailwind.config.ts`.
