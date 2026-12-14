# 01: App skeleton, plus creating and listing Decks in Supabase

**What to build:** A learner opens StudySprint (no login) and sees a home page that lists every Deck, newest first. Each Deck shows its card count. If there are no Decks, the page shows a friendly empty-state message. The page also says clearly that all decks are public. A form on the page creates a Deck from a name. Leading and trailing spaces are trimmed. An empty, whitespace-only or 100+-character name is rejected, with an error shown next to the name field. A valid name creates the Deck and takes the learner to that Deck's page. For now the Deck page only shows the Deck's name. Cards are added in ticket 02. A Deck URL that doesn't exist, or that isn't a UUID, shows a not-found page instead of crashing.

The repo has no app code yet: there is no `package.json` and no app directory, only leftover `node_modules`/`.next`. So this ticket creates the Next.js 16 App Router project from scratch, with Cache Components on, plus Vitest and lint. All DB reads are dynamic (`await connection()` inside `<Suspense>`). The Supabase client exists only in server code and uses `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from the environment. This ticket also starts the pure **Leitner domain module** with the constants (`MIN_BOX = 1`, `MAX_BOX = 5`, `MAX_CARD_TEXT = 200`, `MAX_DECK_NAME = 100`) and `validateDeckName`. Lengths are counted in Unicode code points. The ticket also creates the thin server-only data layer (`listDecks` with card counts, `getDeck`, `createDeck`) and `createDeckAction`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

> **Manual step (human):** running the SQL migration in the Supabase SQL editor is done by hand. The agent checks the migration file into the repo and documents the step in the README. A person then pastes it into the Supabase SQL editor and puts the project URL and secret key in `.env.local`. The migration creates **both** tables now, as one migration per the spec, so that Deck card counts work from day one and ticket 02 needs no schema change.

### SQL migration (from the spec's data model)

```sql
create table decks (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 100),
  created_at  timestamptz not null default now()
);

create table cards (
  id          uuid primary key default gen_random_uuid(),
  deck_id     uuid not null references decks(id),
  front       text not null check (char_length(front) between 1 and 200),
  back        text not null check (char_length(back)  between 1 and 200),
  box         smallint not null default 1 check (box between 1 and 5),
  created_at  timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

-- RLS on, no policies: the anon key can do nothing; only the server's secret key works.
alter table decks enable row level security;
alter table cards enable row level security;
```

### Acceptance criteria

- [ ] The Next.js App Router project exists, and `npm run lint`, `npm test` and `npm run build` all pass (AC31)
- [ ] The SQL migration above is checked into the repo, and the README explains how to run it by hand in the Supabase SQL editor and which env vars to set
- [ ] Inserting a card with `box = 6` or a 201-character front directly through SQL fails because of a constraint (AC13)
- [ ] Submitting "Spanish" creates the Deck and takes the learner to its Deck page. "Spanish" then appears in the home-page list (AC1)
- [ ] Submitting an empty name or "   " creates nothing and shows an error on the name field (AC2) **[unit]**
- [ ] A 100-character name is accepted and a 101-character name is rejected (AC3) **[unit]**
- [ ] " Spanish " is stored and shown as "Spanish" (AC4) **[unit]**
- [ ] The home page lists every Deck, newest first, each with its card count, and shows an empty-state message when there are no Decks (AC5)
- [ ] `/decks/<random-uuid>` and `/decks/not-a-uuid` both show a not-found page, not an error page (AC6)
- [ ] No login is needed anywhere, and both the README and the home page say that all decks are public (AC29)
- [ ] No Supabase key appears in client JS bundles, and a query using the anon key returns no rows (AC30)
- [ ] The domain module has no I/O, React or Supabase imports, and its Vitest tests sit next to it
