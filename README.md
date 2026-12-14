# StudySprint

A tiny flashcard app with the Leitner method. There is no login.

> **All decks are public.** Everyone who opens StudySprint shares one space and can see every deck and card. Don't put anything private in a deck.

## Stack

Next.js 16 (App Router, Cache Components), Supabase Postgres, and Vitest.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. **Create the database schema (manual step).** Open your Supabase project, go to **SQL Editor**, paste the whole of [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql), and click **Run**. It creates the `decks` and `cards` tables with their constraints, and turns on row-level security with no policies, so the public (anon) key can't read or write anything.

   If the app later reports `Could not find a relationship between 'decks' and 'cards'`, run `notify pgrst, 'reload schema';` in the SQL editor to refresh Supabase's schema cache.

3. **Set environment variables** in `.env.local` at the repo root. This file is git-ignored:

   ```bash
   SUPABASE_URL=https://<your-project-ref>.supabase.co
   SUPABASE_SECRET_KEY=<your secret key (sb_secret_...) from Project Settings → API Keys>
   ```

   Only server code reads these. Never prefix them with `NEXT_PUBLIC_`.

4. Run the app:

   ```bash
   npm run dev
   ```

## Scripts

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Production build                |
| `npm start`         | Serve the production build      |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | TypeScript, no emit             |
| `npm test`          | Vitest unit tests (domain only) |

## Layout

- `src/domain/leitner.ts`: the pure Leitner domain module (rules, validation, constants), with tests next to it.
- `src/server/`: server-only code: the Supabase client, the thin data layer, and the Server Actions.
- `src/app/`: pages.
- `supabase/migrations/`: the SQL schema, run by hand.
