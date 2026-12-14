"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/server/actions";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);
  const nameError = state.errors?.name;

  return (
    <form action={formAction} noValidate>
      <label htmlFor="deck-name">Deck name</label>{" "}
      <input
        id="deck-name"
        name="name"
        type="text"
        defaultValue={state.values?.name ?? ""}
        aria-invalid={nameError ? true : undefined}
        aria-describedby={nameError ? "deck-name-error" : undefined}
      />{" "}
      <button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create deck"}
      </button>
      {nameError && (
        <p id="deck-name-error" className="field-error" role="alert">
          {nameError}
        </p>
      )}
      {state.errors?.form && (
        <p className="form-error" role="alert">
          {state.errors.form}
        </p>
      )}
    </form>
  );
}
