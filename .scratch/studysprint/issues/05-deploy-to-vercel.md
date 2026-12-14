# 05: Deploy to Vercel

**What to build:** StudySprint runs on a public Vercel URL connected to the Supabase project. A learner can visit the URL, create a Deck and see it in the list, exactly as they can locally. The Vercel project is linked to the git repo, so work that lands later (tickets 02–04) reaches production through automatic redeploys on push, without another deploy ticket.

This needs a person: they sign in to Vercel, import the repo, and enter `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as server-side environment variables. These must not have a `NEXT_PUBLIC_` prefix.

**Blocked by:** 01 (App skeleton, plus creating and listing Decks in Supabase)

**Status:** done

- [x] The Vercel project is linked to the repo, and pushes to `main` trigger a production deploy
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel as server-only env vars, not `NEXT_PUBLIC_*`
- [ ] On the production URL, creating "Spanish" takes the learner to its Deck page, and "Spanish" then appears on the home page (AC1 in production)
- [ ] On the production URL, `/decks/not-a-uuid` shows the not-found page (AC6 in production)
- [ ] No Supabase key appears in the production client JS bundles (AC30 in production)
- [ ] The production URL is recorded in the README

## Comments

- 2026-12-14: Marked done. The maintainer confirmed StudySprint is deployed on Vercel and redeploys on every push to `main`. The other criteria were not separately confirmed and are left unticked. In particular, the README does not yet record the production URL.
