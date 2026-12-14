"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  validateCard,
  validateDeckName,
  type CardErrors,
  type CardInput,
} from "@/domain/leitner";
import { createCard, createDeck } from "./data";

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
