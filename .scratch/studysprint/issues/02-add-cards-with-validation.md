# 02: Add Cards with validation

**What to build:** On a Deck's page, a learner adds a Card by entering a **Front** and a **Back**. Both are trimmed. Both are required, and each can be at most 200 characters, counted in Unicode code points, so an emoji counts as 1. While typing, the form shows a live "n / 200" counter for each field. If a Card is rejected, the error appears on the field that is wrong and the typed values stay in the form. If the Card is accepted, it appears in the list in Box 1 and the form clears. The Deck page lists every Card with its Front, Back and current Box, and shows how many Cards are in each of Boxes 1–5. If the Deck has no Cards, the page says so clearly.

The validation is `validateCard({ front, back })` in the Leitner domain module. It returns `{ ok: true, value }` with the trimmed values, or `{ ok: false, errors: { front?, back? } }`. `addCardAction` runs it on the server, which is the authority, calls the data layer (`createCard`, `listCards`), and revalidates the Deck page. The DB CHECK constraints from ticket 01 are the last line of defence.

**Blocked by:** 01 (App skeleton, plus creating and listing Decks in Supabase)

**Status:** ready-for-agent

### Required unit tests (domain module)

- [ ] A card with an empty front is rejected with the error **"Front is required"** on `front`
- [ ] A card with a 201-character back is rejected, with an error on `back`

### Acceptance criteria

- [ ] Adding front "hola" and back "hello" shows the Card in the Deck's list in Box 1, and the form clears (AC7)
- [ ] An empty or whitespace-only front, or an empty or whitespace-only back, is rejected. The error shows on the right field, the typed values stay in the form, and no Card is created (AC8) **[unit]**
- [ ] A front or back of exactly 200 characters is accepted, and 201 characters is rejected (AC9) **[unit]**
- [ ] A front made of 200 emoji is accepted (AC10) **[unit]**
- [ ] Leading and trailing whitespace is removed before saving, and "  x  " counts as 1 character (AC11) **[unit]**
- [ ] The Deck page shows every Card's front, back and Box, and the Card count for each of Boxes 1–5 (AC12)
- [ ] A Deck with no Cards shows a message asking the learner to add some
- [ ] The form shows a live character counter out of 200 for front and back
- [ ] `npm run lint`, `npm test` and `npm run build` all pass
