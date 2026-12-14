"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  isOutcome,
  nextBox,
  validateCard,
  validateDeckName,
  type Box,
  type CardErrors,
  type CardInput,
  type Outcome,
} from "@/domain/leitner";
import { createCard, createDeck, getCard, setBox } from "./data";

/** A text field from a submitted form, or "" if it is missing. */
function formText(formData: FormData, name: string): string {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw : "";
}

export type CreateDeckState = {
  errors?: { name?: string; form?: string };
  values?: { name: string };
};

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const name = formText(formData, "name");

  const result = validateDeckName(name);
  if (!result.ok) return { errors: result.errors, values: { name } };

  let id: string;
  try {
    ({ id } = await createDeck(result.value.name));
  } catch (error) {
    console.error("createDeck failed", error);
    return {
      errors: { form: "Could not create the deck. Please try again." },
      values: { name },
    };
  }

  revalidatePath("/");
  redirect(`/decks/${id}`);
}

export type AddCardState = {
  /** Increments on every submission so the form can remount: cleared on success, refilled on error. */
  submission: number;
  errors?: CardErrors & { form?: string };
  values?: CardInput;
};

/** Adds a Card to Box 1 of a Deck. Bind `deckId` before passing it to `useActionState`. */
export async function addCardAction(
  deckId: string,
  prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const values = { front: formText(formData, "front"), back: formText(formData, "back") };
  const submission = prev.submission + 1;

  const result = validateCard(values);
  if (!result.ok) return { submission, errors: result.errors, values };

  try {
    // deckId comes from the client; the cards.deck_id foreign key rejects one with no Deck.
    await createCard(deckId, result.value);
  } catch (error) {
    console.error("createCard failed", error);
    return {
      submission,
      errors: { form: "Could not add the card. Please try again." },
      values,
    };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/"); // The home page shows each Deck's card count.
  return { submission };
}

export type RecordAnswerResult = { ok: true; box: Box } | { ok: false; error: string };

const SAVE_FAILED = "Could not save your answer. Please try again.";

/**
 * Records a Got it / Missed it answer. The client sends only the Card id and the
 * Outcome; the new Box is computed here from the Card's stored Box.
 */
export async function recordAnswerAction(
  cardId: string,
  outcome: Outcome,
): Promise<RecordAnswerResult> {
  // Server Actions are public endpoints: anyone can send any values, so check them at runtime.
  if (typeof cardId !== "string" || !isOutcome(outcome)) {
    return { ok: false, error: "Invalid answer." };
  }

  try {
    const card = await getCard(cardId);
    if (!card) return { ok: false, error: "This card no longer exists." };

    const updated = await setBox(card.id, card.box, nextBox(card.box, outcome));
    // null: the Box changed since we read it, so this answer was not applied.
    if (!updated) return { ok: false, error: SAVE_FAILED };

    revalidatePath(`/decks/${card.deckId}`);
    return { ok: true, box: updated.box };
  } catch (error) {
    console.error("recordAnswer failed", error);
    return { ok: false, error: SAVE_FAILED };
  }
}
