# Siddhi Deshpande · Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion, deployed on **Vercel**, with a small backend:

- **Contact form** → `api/contact.js` (Vercel function) → **Supabase** `messages` table
- **`/admin`** → Supabase Auth sign-in, list / mark read / delete messages
- **Vercel Analytics** for page views (public pages only)
- **Admin tabs:** Inbox (search, replied, notes, CSV) · Insights (resume downloads, clicks) · Site ("Open to work" badge, resume upload) · Content (edit every section, no redeploy)
- **Writing** section with your latest Medium posts (`api/medium.js`; hidden until you have a post)
- **Email alert** for each new message via Resend (optional)

## Run locally

Requires Node.js 20.19+.

```bash
cp .env.example .env.local   # then fill in the values (see below)
npm install
npm run dev                  # http://localhost:5173  and  http://localhost:5173/admin
```

`npm run dev` also runs the functions in `api/` (via a small plugin in `vite.config.js`), so the contact form works locally.
Without `.env.local` the site still runs; the form shows "not set up yet" and `/admin` shows setup instructions.

## Environment variables

| Name | Where it's used | Secret? |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | browser (/admin) + `api/contact` | No, public |
| `VITE_SUPABASE_ANON_KEY` | browser (/admin) + `api/contact` | No, public; RLS limits it |
| `RATE_LIMIT_SALT` | `api/contact` only | **Yes** |
| `VITE_VERCEL_ANALYTICS_URL` | /admin link (optional) | No |
| `RESEND_API_KEY` | `api/contact` email alert (optional) | **Yes** |
| `CONTACT_NOTIFY_EMAIL` | where alerts are sent (optional) | No |

The Supabase **service_role / secret key is not used anywhere** and must never be added.
`.env`, `.env.local` etc. are git-ignored; only `.env.example` is committed.

## Security model

All rules live in the database (`supabase/schema.sql`):

- **Public (anon key):** may only `INSERT` into `messages` (name, email, message, ip_hash). Cannot read, update or delete.
- **Admin:** a signed-in user listed in `admin_users` may read, mark read/unread and delete. Other signed-in users get nothing.
- **Spam:** honeypot field + server-side validation + 3 messages / 10 min per visitor (by salted IP hash; raw IPs are never stored),
  plus a database trigger capping floods (30 / 10 min overall, 5 / hour per email) even if someone bypasses the API.
- Length and email-format checks are enforced in the browser, the API **and** the database.

## Edit content

| What | Where |
| --- | --- |
| Name, email, location, photo | `src/data/site.js` → `profile` (photo file: `src/assets/siddhi-portrait.webp`) |
| GitHub, LinkedIn, X, Medium | `src/data/site.js` → `links` (empty string hides a link) |
| Resume | `public/resume/Siddhi_Deshpande_Resume.pdf` |
| All section text and projects | `src/data/content.js` (defaults; edits made in /admin → Content override them) |

## Project structure

```
api/contact.js             Vercel function: validate, honeypot, rate limit, insert
supabase/schema.sql        tables, RLS policies, rate-limit function, flood guard
vercel.json                /admin rewrite + noindex header
src/admin/                 AdminPage (auth gate), LoginForm, MessagesPanel, AdminLayout
src/lib/supabase.js        browser Supabase client (admin only, lazy-loaded)
src/lib/contactRules.js    validation shared by form and API
src/data/                  all editable content
src/components/            ui/, layout/, sections/
```

## Deploy

Push to GitHub; Vercel builds automatically (`npm run build`, output `dist`). See the setup checklist in the next section.

## One-time setup checklist

**Supabase**
1. Create a project at https://supabase.com.
2. SQL Editor → paste all of `supabase/schema.sql` → Run. Then do the same with `supabase/002_admin_features.sql`.
3. Authentication → Sign In / Providers → turn **off** "Allow new users to sign up".
4. Authentication → Users → Add user → Create new user (your email + strong password, Auto Confirm).
5. SQL Editor → run the commented `insert into public.admin_users ...` at the bottom of `schema.sql`.
6. Project Settings → API keys: copy the Project URL and the anon / publishable key.

**Vercel**
1. Project → Settings → Environment Variables: add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `RATE_LIMIT_SALT`
   (and optionally `VITE_VERCEL_ANALYTICS_URL`) for Production and Preview.
2. Project → Analytics → Enable Web Analytics.
3. Redeploy (env vars are read at build time).
4. Test: send a message from the live site, then sign in at `/admin`.
