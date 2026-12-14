# Spec: StudySprint MVP (decks, cards, Leitner study)

Status: ready-for-agent

## Problem and users

StudySprint is for individual learners, such as students preparing for an exam or anyone memorising vocabulary, definitions or facts, who want to study with flashcards in a browser without creating an account. Their problem is that paper cards and general note apps don't track which cards the learner already knows and which they keep missing. So learners spend as much time on easy cards as on hard ones, or lose track of the cards they keep getting wrong. They want a tiny web app where they can make a deck, add short question/answer cards, and study them with the Leitner method, so the cards they struggle with come up first and the ones they know move out of the way. There are no logins, so every user shares one public space. Users must accept that anything they put in a deck is visible to everyone, which suits a short-lived, low-stakes study tool.

## Solution

StudySprint is a small web app with no login. Anyone who opens it can:

1. Create a **deck** with a name.
2. Add **cards** to a deck. Each card has a **front** (question) and a **back** (answer).
3. **Study** a deck. Cards are shown front first. The user flips the card to see the back, then judges themselves by clicking **Got it** or **Missed it**. Each card sits in a Leitner **box** from 1 to 5. Got it moves the card up one box and Missed it sends it back to box 1. A study session shows every card in the deck once, lowest box first.

There are no due dates, no typed answers, and no editing or deleting. All data is shared by everyone who uses the app.

## User Stories

### Decks

1. As a learner, I want to create a deck by giving it a name, so that I can group related cards.
2. As a learner, I want the app to reject an empty or whitespace-only deck name, so that every deck has a name I can recognise.
3. As a learner, I want the app to reject a deck name longer than 100 characters, so that names stay readable in the list.
4. As a learner, I want to see an error message next to the name field when my deck name is invalid, so that I know what to fix.
5. As a learner, I want leading and trailing spaces trimmed from a deck name, so that " Spanish " and "Spanish" look the same.
6. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on.
7. As a learner, I want each deck in the list to show how many cards it has, so that I can tell full decks from empty ones.
8. As a learner, I want the deck list to show the newest deck first, so that the deck I just made is easy to find.
9. As a learner, I want to see a friendly message when no decks exist yet, so that I know to create one.
10. As a learner, I want to open a deck from the list, so that I can see and add its cards.
11. As a learner, I want to land on the new deck's page right after creating it, so that I can start adding cards straight away.
12. As a learner, I want a deck URL that doesn't exist to show a "not found" page, so that a bad link doesn't crash the app.

### Cards

13. As a learner, I want to add a card to a deck by entering a front and a back, so that I can build my study material.
14. As a learner, I want the app to reject a card whose front is empty or only whitespace, so that every card has a question.
15. As a learner, I want the app to reject a card whose back is empty or only whitespace, so that every card has an answer.
16. As a learner, I want the app to reject a front or back longer than 200 characters, so that cards stay short enough to review quickly.
17. As a learner, I want to see which field is wrong and why when a card is rejected, so that I can fix it without guessing.
18. As a learner, I want my input kept in the form when a card is rejected, so that I don't have to retype it.
19. As a learner, I want the form cleared after a card is added, so that I can quickly add the next one.
20. As a learner, I want leading and trailing whitespace trimmed from front and back, so that stray spaces don't count against the 200-character limit.
21. As a learner, I want the form to show how many characters I have used out of 200, so that I can stay within the limit while typing.
22. As a learner, I want every new card to start in box 1, so that it is studied before cards I already know.
23. As a learner, I want to see all cards in a deck with their front, back and current box, so that I can check my material and progress.
24. As a learner, I want the deck page to show how many cards are in each box (1–5), so that I can see my progress at a glance.
25. As a learner, I want a clear message when a deck has no cards, so that I know I need to add some before studying.

### Studying

26. As a learner, I want a "Study" button on a deck's page, so that I can start a study session.
27. As a learner, I want the Study button hidden or disabled when the deck has no cards, so that I can't start an empty session.
28. As a learner, I want cards in a session ordered lowest box first, so that the cards I know least come up first.
29. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
30. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
31. As a learner, I want a "Show answer" button that flips the card to show the back, so that I can check myself.
32. As a learner, I want the Got it and Missed it buttons to appear only after I flip the card, so that I can't grade a card without seeing its answer.
33. As a learner, I want Got it to move the card up one box, so that cards I know come up later next time.
34. As a learner, I want Got it on a box-5 card to leave it in box 5, so that box 5 means "known".
35. As a learner, I want Missed it to send the card back to box 1 from any box, so that cards I forgot get more practice.
36. As a learner, I want each answer saved as soon as I click it, so that my progress is kept even if I leave halfway.
37. As a learner, I want to see each card only once per session, so that a session has a clear end.
38. As a learner, I want a card I missed to wait until the next session rather than come back right away, so that the session stays one simple pass.
39. As a learner, I want to see my position in the session (for example "3 / 12"), so that I know how much is left.
40. As a learner, I want to see the card's current box while studying, so that I know how well I have learned it.
41. As a learner, I want a summary at the end of the session with how many I got and how many I missed, so that I can see how I did.
42. As a learner, I want links back to the deck and to study again from the summary, so that I can keep going.
43. As a learner, I want a new session to use the boxes saved in the last session, so that progress carries forward.
44. As a learner, I want the buttons disabled while my answer is saving, so that a double-click doesn't record the same card twice.
45. As a learner, I want a visible error if saving an answer fails, so that I know my progress for that card wasn't recorded.

### Platform

46. As a learner, I want to use the app without signing up, so that I can start studying immediately.
47. As a learner, I want to be told that all decks are public, so that I don't put private information in them.
48. As the developer, I want the database reached only from server code with a server-only key, so that the browser can't read or change data directly.
49. As the developer, I want the Leitner rules and card validation in one pure, tested module, so that the core rules are correct and easy to change.
50. As the developer, I want the database to enforce the same limits as the app (text length, box range), so that bad data can't get in another way.

## Implementation Decisions

### Stack

- Next.js (App Router) deployed on Vercel. Supabase Postgres for storage. Vitest for unit tests. No auth, no AI.
- Server Components read data. Server Actions write data. The Supabase client is created only in server code, using a secret key from environment variables (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`). Row-level security is enabled on both tables, with no policies, so the public (anon) key can do nothing.
- Because grading is self-reported, the back of a card may be sent to the browser together with the front. The study page loads the whole ordered session at once and records each answer through a Server Action.

### Data model

Two tables. There is no review history table and no scheduling column.

**`decks`**

| column       | type          | rules                                                       |
| ------------ | ------------- | ----------------------------------------------------------- |
| `id`         | `uuid`        | primary key, default `gen_random_uuid()`                    |
| `name`       | `text`        | not null; `char_length(name) BETWEEN 1 AND 100`; stored trimmed |
| `created_at` | `timestamptz` | not null, default `now()`                                   |

**`cards`**

| column       | type          | rules                                                         |
| ------------ | ------------- | ------------------------------------------------------------- |
| `id`         | `uuid`        | primary key, default `gen_random_uuid()`                      |
| `deck_id`    | `uuid`        | not null, foreign key → `decks.id`; indexed                   |
| `front`      | `text`        | not null; `char_length(front) BETWEEN 1 AND 200`; stored trimmed |
| `back`       | `text`        | not null; `char_length(back) BETWEEN 1 AND 200`; stored trimmed  |
| `box`        | `smallint`    | not null, default `1`; `CHECK (box BETWEEN 1 AND 5)`          |
| `created_at` | `timestamptz` | not null, default `now()`                                     |

The schema is a single SQL migration that is checked in and run by hand in the Supabase SQL editor.

### Exact Leitner rules

- **R1 New card.** A card is created in box 1.
- **R2 Got it.** `newBox = min(box + 1, 5)`. So 1→2, 2→3, 3→4, 4→5, 5→5.
- **R3 Missed it.** `newBox = 1` from any box, including box 1.
- **R4 Study order.** A session contains **every** card in the deck, sorted by `box` ascending, then `created_at` ascending, then `id` ascending as a final tie-breaker. The order is deterministic, with no shuffling.
- **R5 Snapshot.** The order is fixed when the session starts. Answering a card changes its stored box but does not reorder or re-queue the session. Each card is shown exactly once, and a missed card does not come back in the same session.
- **R6 Persist immediately.** Each answer writes the new box to the database straight away. Leaving mid-session keeps every answer already given, and cards not yet reached keep their box.
- **R7 Box comes from the server.** The new box is computed on the server from the card's current stored box and the outcome. The client sends only the card id and the outcome (`got` | `missed`), never a box number.
- **R8 Summary.** At the end of the session the summary shows the total cards studied, the number of Got it answers, and the number of Missed it answers. Got it + Missed it = total.

### Card and deck validation

- Trim leading and trailing whitespace first. Validate and store the trimmed value.
- Front: required (at least 1 character after trimming), at most 200 characters.
- Back: same rules as front.
- Deck name: required, at most 100 characters.
- "Characters" means Unicode code points, matching Postgres `char_length`. An emoji counts as 1, not 2.
- Validation runs on the server in the Server Action, using the domain module. The form may also show a live character counter, but the server is the authority. The database `CHECK` constraints are a final safety net.
- When validation fails, the action returns errors keyed by field (`name`, `front`, `back`), and the form shows them while keeping what the user typed.

### Modules

1. **Leitner domain module** (pure TypeScript; no I/O, React or Supabase). This is the one tested seam:
   - `nextBox(box, outcome)`: returns the new box per R2 and R3. `outcome` is `"got" | "missed"`.
   - `studyOrder(cards)`: returns a new array ordered per R4, without changing the input.
   - `validateCard({ front, back })`: returns either `{ ok: true, value: { front, back } }` with trimmed values, or `{ ok: false, errors: { front?, back? } }`.
   - `validateDeckName(name)`: the same shape, for the deck name.
   - Exported constants: `MIN_BOX = 1`, `MAX_BOX = 5`, `MAX_CARD_TEXT = 200`, `MAX_DECK_NAME = 100`.
2. **Data layer** (server-only): a thin wrapper around Supabase with `listDecks()` (including card counts), `getDeck(id)`, `listCards(deckId)`, `createDeck(name)`, `createCard(deckId, front, back)`, `getCard(id)` and `setBox(cardId, box)`. It contains no rules of its own.
3. **Server Actions**: `createDeckAction`, `addCardAction` and `recordAnswerAction(cardId, outcome)`. Each one validates with the domain module, calls the data layer, and revalidates the affected pages. `recordAnswerAction` reads the current box, applies `nextBox`, and writes it back.
4. **Pages**:
   - Home (`/`): deck list and a create-deck form.
   - Deck (`/decks/[id]`): the card list with each card's box, counts per box, the add-card form, and the Study button.
   - Study (`/decks/[id]/study`): a client component that steps through the session loaded by the server in `studyOrder` order.

## Acceptance Criteria

Each criterion can be checked by hand in the running app. Those marked **[unit]** must also be covered by unit tests of the domain module.

### Decks

- **AC1** Submitting a deck name "Spanish" on the home page creates the deck and takes the user to its deck page. "Spanish" then appears in the home-page list.
- **AC2** Submitting an empty name or "   " creates nothing and shows an error on the name field. **[unit]**
- **AC3** A 100-character name is accepted. A 101-character name is rejected with an error. **[unit]**
- **AC4** " Spanish " is stored and shown as "Spanish". **[unit]**
- **AC5** The home page lists every deck, newest first, each with its card count. With no decks it shows an empty-state message.
- **AC6** Visiting `/decks/<random-uuid>` or `/decks/not-a-uuid` shows a not-found page, not an error page.

### Cards

- **AC7** Adding a card with front "hola" and back "hello" shows it in the deck's card list in box 1, and the form clears.
- **AC8** A card with an empty or whitespace-only front, or an empty or whitespace-only back, is rejected. The error is shown on the right field, the typed values stay in the form, and no card is created. **[unit]**
- **AC9** A front or back of exactly 200 characters is accepted. 201 characters is rejected. **[unit]**
- **AC10** A front made of 200 emoji is accepted, because length is counted in code points. **[unit]**
- **AC11** Leading and trailing whitespace on front and back is removed before saving, and a value like "  x  " counts as 1 character. **[unit]**
- **AC12** The deck page shows every card's front, back and box, and the number of cards in each of boxes 1–5.
- **AC13** Inserting a card with `box = 6` or a 201-character front directly through SQL fails because of a database constraint.

### Leitner rules

- **AC14** `nextBox(b, "got")` returns 2, 3, 4, 5 and 5 for b = 1, 2, 3, 4 and 5. **[unit]**
- **AC15** `nextBox(b, "missed")` returns 1 for every b from 1 to 5. **[unit]**
- **AC16** `studyOrder` sorts by box ascending, then `created_at` ascending, then `id` ascending, and does not change its input. **[unit]**
- **AC17** In a deck with cards A (box 3, oldest), B (box 1), C (box 3, newest) and D (box 2), a session shows B, D, A, C. **[unit]**, and checked by hand with box values set in SQL.

### Studying

- **AC18** A deck with zero cards shows no active Study button and shows a message asking the user to add cards.
- **AC19** On the study page, only the front and a "Show answer" button are visible at first. The Got it and Missed it buttons are not visible until "Show answer" is clicked, which then reveals the back.
- **AC20** Clicking Got it on a box-2 card and then reloading the deck page shows that card in box 3. Clicking Missed it on a box-4 card shows it in box 1.
- **AC21** Every card in the deck appears exactly once in a session. A card answered Missed it does not reappear in the same session.
- **AC22** The study page shows the position ("n / total") and the current card's box.
- **AC23** After answering 3 of 5 cards and leaving the page, the deck page shows the 3 new boxes, and the other 2 cards keep their old boxes.
- **AC24** After the last card, a summary shows total, Got it count and Missed it count, which add up to the total. It links back to the deck and offers to study again.
- **AC25** Starting a new session uses the boxes saved in the previous one: the missed cards (now box 1) come first.
- **AC26** While an answer is saving, Got it and Missed it are disabled, so a fast double-click updates the box only once.
- **AC27** If saving an answer fails, an error message is shown and the session does not silently move on.
- **AC28** `recordAnswerAction` accepts only a card id and an outcome. Sending any other outcome value is rejected, and the box is never taken from the client.

### Platform

- **AC29** No login is needed anywhere. The README and the home page say that all decks are public.
- **AC30** No Supabase key appears in client JavaScript bundles. With RLS on and no policies, a query using the anon key returns no rows.
- **AC31** `npm run lint`, `npm test` and `npm run build` all pass.

## Testing Decisions

- **One seam: the Leitner domain module.** It is pure, so it is tested with plain Vitest unit tests: no database, no React, no mocks.
- **Good tests check external behaviour.** Call `nextBox`, `studyOrder`, `validateCard` and `validateDeckName` with inputs and check their outputs. Don't test private helpers or how the code is written internally. Table-driven tests suit `nextBox` (all 10 box × outcome pairs) and the length limits (0, 1, limit, limit + 1, whitespace-only, emoji).
- **Cover** at least every criterion tagged **[unit]**: AC2–AC4, AC8–AC11 and AC14–AC17.
- **Not unit-tested:** the data layer, Server Actions and pages. They are thin by design, with no rules of their own, and are checked by hand against the acceptance criteria in a running app connected to a Supabase project.
- **Prior art:** none. The repo has no code yet, so these are the first tests. Put the test file next to the module it tests.

## Out of Scope

- Typed answers and any answer matching (normalization, fuzzy matching). Grading is flip-then-self-report only.
- Due dates, review intervals, `next_review_at`, "all caught up" screens, or any scheduling. Every session includes every card.
- Shuffling. The order is deterministic.
- Re-showing missed cards within the same session.
- Editing cards, renaming decks, and deleting cards or decks.
- Resetting a deck's progress or manually setting a card's box.
- Login, user accounts, per-user or per-browser decks, private decks, and share links.
- Review history, statistics, streaks and charts.
- Images, rich text, Markdown or audio on cards.
- Importing or exporting cards (CSV, Anki and so on).
- Searching, filtering, sorting options and tags.
- AI features of any kind.
- Offline support and a mobile app.
- Rate limiting and abuse protection on the public data.
- End-to-end or integration tests, and tests of the data layer or Server Actions.

## Further Notes

- **Change from the grilling session:** that session chose typed answers, real Leitner scheduling (1/2/4/8/16-day intervals with `next_review_at`), shuffling within a box, and delete card/deck. This spec drops all four on purpose: self-graded flips, a plain lowest-box-first pass with no dates, deterministic order, and no deleting. Decisions kept from the grilling session: global decks with no owner, `box` as a column on `cards`, no review history, Supabase reached only from the server with RLS on and no policies, and the box move as a pure tested function.
- **Defaults I chose** that the grilling session didn't settle: a 100-character limit on deck names, newest-first deck list, oldest-first order within a box, counting length in code points, and a per-box count on the deck page. Each one is cheap to change.
- Because there's no deleting, a mistyped card stays in the deck. That's acceptable for the MVP.
- The project has no `GLOSSARY.md` yet. The terms used here are **Deck**, **Card**, **Front**, **Back**, **Box**, **Study session** and **Outcome** (Got it / Missed it). They are good candidates for `/domain-modeling`.
- The scaffold is Next 16.x with Cache Components on. Database reads must be dynamic, which means `await connection()` inside a `<Suspense>` boundary, so study data is never served from cache.
