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

/** How a learner judged themselves on a Card: Got it or Missed it. */
export type Outcome = "got" | "missed";

/** True only for "got" or "missed". Use it on anything a client sends. */
export function isOutcome(value: unknown): value is Outcome {
  return value === "got" || value === "missed";
}

/** The Box a Card moves to after an answer: Got it moves up one (to at most MAX_BOX), Missed it goes back to MIN_BOX. */
export function nextBox(box: Box, outcome: Outcome): Box {
  if (outcome === "missed") return MIN_BOX;
  return Math.min(box + 1, MAX_BOX) as Box;
}

/**
 * The order of a Study session, as a new array: lowest Box first, then oldest
 * (`createdAt`, an ISO timestamp) first, then by id. The input is not changed.
 */
export function studyOrder<T extends { id: string; box: Box; createdAt: string }>(
  cards: readonly T[],
): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      toMicroseconds(a.createdAt) - toMicroseconds(b.createdAt) ||
      compareIds(a.id, b.id),
  );
}

/**
 * An ISO timestamp in microseconds since the epoch. Postgres keeps microseconds
 * but `Date.parse` stops at milliseconds, so read digits 4–6 of the fraction here.
 */
function toMicroseconds(iso: string): number {
  const fraction = /\.(\d+)/.exec(iso)?.[1] ?? "";
  const extraMicros = Number(fraction.padEnd(6, "0").slice(3, 6));
  return Date.parse(iso) * 1000 + extraMicros;
}

/** Plain code-unit order, so lowercase UUIDs sort as Postgres sorts them. */
function compareIds(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/** How many Cards are in each Box; empty Boxes count 0. */
export function countCardsByBox(cards: readonly { box: Box }[]): Record<Box, number> {
  const counts = Object.fromEntries(BOXES.map((box) => [box, 0])) as Record<Box, number>;
  for (const { box } of cards) counts[box] += 1;
  return counts;
}
