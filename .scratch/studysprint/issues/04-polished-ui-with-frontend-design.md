# 04: Polished UI using the frontend-design skill

**What to build:** StudySprint looks deliberate and consistent instead of unstyled. Use the `frontend-design` skill to choose a visual direction: typography, colour and spacing. Apply it across all three pages:
- **Home:** the Deck list, the create-deck form and the "all decks are public" notice
- **Deck page:** the Card list, the per-Box progress display, the add-card form with its character counters, and the Study button
- **Study page:** the flip from Front to Back, Got it / Missed it, the "n / total" and Box indicators, and the summary

Empty states, field errors, the saving state, the save-error state and the not-found page also get proper styling. Behaviour does not change. This ticket is presentation only.

**Blocked by:** 01 (App skeleton, plus creating and listing Decks in Supabase), 02 (Add Cards with validation), 03 (Study session with Leitner Boxes)

**Status:** ready-for-agent

- [ ] The `frontend-design` skill was used, and its chosen direction is applied the same way on Home, Deck, Study and not-found
- [ ] The per-Box counts (1–5) are shown as a clear visual progress display on the Deck page
- [ ] The study Card makes the Front/Back flip obvious. Got it and Missed it are still hidden until the flip
- [ ] Empty states, field errors, the disabled/saving state and save errors are all clearly visible and styled
- [ ] The layout works at mobile and desktop widths
- [ ] Every acceptance criterion from tickets 01–03 still holds. In particular, the unit tests are unchanged and still pass
- [ ] `npm run lint`, `npm test` and `npm run build` all pass
