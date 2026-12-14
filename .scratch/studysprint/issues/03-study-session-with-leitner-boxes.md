# 03: Study session with Leitner Boxes

**What to build:** A learner clicks **Study** on a Deck page. The button is disabled or hidden when the Deck has no Cards, and the page asks the learner to add some. A Study session shows every Card in the Deck exactly once. Cards come lowest Box first, then oldest first, then by id, and the order is fixed when the session starts. At first, each Card shows only its Front, plus a "Show answer" button. Clicking it reveals the Back and the **Got it** and **Missed it** buttons. Got it moves the Card up one Box, to a maximum of 5. Missed it sends it to Box 1. Each answer is saved straight away. While it saves, both buttons are disabled. If the save fails, a visible error appears and the session does not move on. The page shows the position ("3 / 12") and the current Card's Box. After the last Card, a summary shows the total, the Got it count and the Missed it count, with links back to the Deck and to study again. A new session uses the saved Boxes, so Cards that were missed come first.

This ticket adds `nextBox(box, outcome)` and `studyOrder(cards)` to the Leitner domain module. `studyOrder` returns a new array and does not change its input. It also adds `getCard` / `setBox` to the data layer, and `recordAnswerAction(cardId, outcome)`. That action accepts only `"got" | "missed"`, reads the Card's stored Box, applies `nextBox` on the server and writes the result. The client never sends a Box number. The study page loads the whole ordered session from the server. A client component steps through it.

**Blocked by:** 02 (Add Cards with validation)

**Status:** ready-for-agent

### Required unit tests (domain module)

- [ ] Box 2 + Got it → Box 3
- [ ] Box 5 + Got it → stays Box 5
- [ ] Box 4 + Missed it → Box 1
- [ ] Given cards in Boxes 3, 1 and 2, the first card in `studyOrder` is the Box-1 card

### Acceptance criteria

- [ ] `nextBox(b, "got")` returns 2, 3, 4, 5, 5 for b = 1–5 (AC14) **[unit]**
- [ ] `nextBox(b, "missed")` returns 1 for every b from 1 to 5 (AC15) **[unit]**
- [ ] `studyOrder` sorts by box ascending, then `created_at` ascending, then `id` ascending, and does not change its input (AC16) **[unit]**
- [ ] Cards A (Box 3, oldest), B (Box 1), C (Box 3, newest) and D (Box 2) are studied in the order B, D, A, C. This is covered by a unit test, and also checked by hand with Box values set in SQL (AC17) **[unit]**
- [ ] A Deck with zero Cards has no active Study button and asks the learner to add Cards (AC18)
- [ ] At first only the Front and "Show answer" are visible. Got it and Missed it appear only after the flip, together with the Back (AC19)
- [ ] Got it on a Box-2 Card shows Box 3 after the Deck page is reloaded. Missed it on a Box-4 Card shows Box 1 (AC20)
- [ ] Every Card appears exactly once per session, and a missed Card does not come back in the same session (AC21)
- [ ] The study page shows "n / total" and the current Card's Box (AC22)
- [ ] After answering 3 of 5 Cards and leaving, the Deck page shows the 3 new Boxes and the other 2 Cards keep their old Boxes (AC23)
- [ ] The summary shows the total, Got it and Missed it counts, which add up to the total, and links back to the Deck and to study again (AC24)
- [ ] A new session uses the saved Boxes, so missed Cards (now in Box 1) come first (AC25)
- [ ] Got it and Missed it are disabled while an answer saves, so a fast double-click updates the Box only once (AC26)
- [ ] A failed save shows an error message and the session doesn't silently move on (AC27)
- [ ] `recordAnswerAction` accepts only a card id and an outcome, rejects any other outcome value, and never takes a Box from the client (AC28)
- [ ] `npm run lint`, `npm test` and `npm run build` all pass
