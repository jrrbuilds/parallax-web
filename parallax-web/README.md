# Parallax Web

The Parallax landing page and (eventually) full website. Built to scale into
authenticated user accounts, paid subscriptions, and a creator dashboard
without re-platforming.

## Stack

- **Next.js 15** (App Router) — React framework, handles routing, SSR,
  static generation
- **TypeScript** — type safety, catches bugs at compile time
- **Tailwind CSS 3** — utility-first styling, design tokens in
  `tailwind.config.ts`
- **Supabase** — Postgres database, auth (when needed), storage (when
  needed). Same backend will serve the iOS app via the Swift SDK.
- **Vercel** (deployment) — hosts the Next.js app, auto-deploys from
  GitHub

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

The repo includes `.env.local` with the Supabase credentials already
filled in (it's gitignored, so it won't be committed). If you need to
recreate it:

```bash
cp .env.local.example .env.local
# Then fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

### 3. Set up the database

Open the Supabase dashboard → SQL Editor → New query. Paste the contents
of `supabase/migrations/0001_create_waitlist.sql` and run it. This
creates the `waitlist` table with Row-Level Security configured so the
public can submit but only you can read.

### 4. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Submit a test
email through the waitlist form. Confirm it appears in Supabase under
Table Editor → waitlist.

## Project structure

```
parallax-web/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, metadata
│   │   ├── page.tsx            # / — Creator landing (primary)
│   │   ├── listeners/page.tsx  # /listeners — Listener landing
│   │   └── globals.css         # Tailwind directives + base styles
│   ├── components/
│   │   └── WaitlistForm.tsx    # Reusable waitlist form
│   └── lib/
│       └── supabase.ts         # Supabase client singleton
├── supabase/
│   └── migrations/
│       └── 0001_create_waitlist.sql
├── tailwind.config.ts          # Design tokens (colors, fonts)
└── package.json
```

## Design system

Colors and fonts are defined as Tailwind theme tokens in
`tailwind.config.ts`. Changing them updates the entire site.

**Palette:** golden taupe — cream `#FDFBD4`, gold `#D4AF37`,
khaki `#BDB76B`, amber `#CE8946`, ink `#1A1200`.

**Typography:** Cormorant Garamond (placeholder for BJ Cree) for
display, DM Sans for body. Loaded via `next/font` for zero layout
shift.

## Security notes

- **Publishable key** (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) is safe
  in the browser. It's the new name for what used to be the `anon`
  key. Row-Level Security in Postgres protects data; the key itself
  grants no access.
- **Secret key** (`sb_secret_...`) is for server-side scripts only.
  Never put it in this repo, in the frontend, or in chat. If it leaks,
  rotate it from the Supabase dashboard immediately.
- The `waitlist` table has an INSERT policy but no SELECT policy. This
  means submissions can be added but never read from the frontend.
  Only the dashboard (or server-side code with the secret key) can
  read the list.

## Deployment

Not yet deployed. Plan: connect GitHub repo to Vercel, point
audioparallax.com DNS at Vercel, replace the existing static site.

## Open items

- Confirm BJ Cree font availability and swap if needed
- Wire up listener page once writer page design is finalized
- Add `/station-contract` page when station contracts are written
- Set up Vercel deployment when ready to cut over from old site
