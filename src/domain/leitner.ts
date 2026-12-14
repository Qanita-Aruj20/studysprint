/**
 * Leitner domain module: the pure rules of StudySprint.
 * No I/O, React or Supabase imports belong here.
 */

export const MIN_BOX = 1;
export const MAX_BOX = 5;
export const MAX_CARD_TEXT = 200;
export const MAX_DECK_NAME = 100;

export type DeckNameResult =
  | { ok: true; value: { name: string } }
  | { ok: false; errors: { name?: string } };

/** Length in Unicode code points, matching Postgres `char_length`. */
function codePointLength(text: string): number {
  return [...text].length;
}

export function validateDeckName(name: string): DeckNameResult {
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return { ok: false, errors: { name: "Deck name is required." } };
  }
  if (codePointLength(trimmed) > MAX_DECK_NAME) {
    return {
      ok: false,
      errors: { name: `Deck name must be at most ${MAX_DECK_NAME} characters.` },
    };
  }
  return { ok: true, value: { name: trimmed } };
}
