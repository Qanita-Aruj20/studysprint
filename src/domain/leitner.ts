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
export function codePointLength(text: string): number {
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

export type CardInput = { front: string; back: string };

export type CardErrors = { front?: string; back?: string };

export type CardResult = { ok: true; value: CardInput } | { ok: false; errors: CardErrors };

/** The error for one trimmed Card field, or undefined if it is valid. */
function cardFieldError(label: string, trimmed: string): string | undefined {
  if (trimmed.length === 0) return `${label} is required`;
  if (codePointLength(trimmed) > MAX_CARD_TEXT) {
    return `${label} must be at most ${MAX_CARD_TEXT} characters`;
  }
  return undefined;
}

export function validateCard({ front, back }: CardInput): CardResult {
  const value = { front: front.trim(), back: back.trim() };
  const errors: CardErrors = {};
  const frontError = cardFieldError("Front", value.front);
  const backError = cardFieldError("Back", value.back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value };
}

/** A Leitner Box, MIN_BOX to MAX_BOX. */
export type Box = 1 | 2 | 3 | 4 | 5;

/** Every Box, in order. */
export const BOXES: readonly Box[] = Array.from(
  { length: MAX_BOX - MIN_BOX + 1 },
  (_, i) => (MIN_BOX + i) as Box,
);

/** How many Cards are in each Box; empty Boxes count 0. */
export function countCardsByBox(cards: readonly { box: Box }[]): Record<Box, number> {
  const counts = Object.fromEntries(BOXES.map((box) => [box, 0])) as Record<Box, number>;
  for (const { box } of cards) counts[box] += 1;
  return counts;
}
