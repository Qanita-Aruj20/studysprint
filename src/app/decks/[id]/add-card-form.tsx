"use client";

import { useActionState, useState } from "react";
import { codePointLength, MAX_CARD_TEXT } from "@/domain/leitner";
import { addCardAction, type AddCardState } from "@/server/actions";

const initialState: AddCardState = { submission: 0 };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} noValidate className="form">
      {/* Remount per submission: success clears the fields, an error refills them with what was typed. */}
      <CardFields key={state.submission} state={state} />
      <button type="submit" disabled={pending} className="button button-primary">
        {pending ? "Adding…" : "Add card"}
      </button>
      {state.errors?.form && (
        <p className="form-error" role="alert">
          {state.errors.form}
        </p>
      )}
    </form>
  );
}

function CardFields({ state }: { state: AddCardState }) {
  return (
    <>
      <CardField name="front" label="Front" initial={state.values?.front} error={state.errors?.front} />
      <CardField name="back" label="Back" initial={state.values?.back} error={state.errors?.back} />
    </>
  );
}

type CardFieldProps = {
  name: "front" | "back";
  label: string;
  initial: string | undefined;
  error: string | undefined;
};

function CardField({ name, label, initial, error }: CardFieldProps) {
  const [value, setValue] = useState(initial ?? "");
  const id = `card-${name}`;
  // Count what will be saved: trimmed, in code points, so an emoji is 1.
  const length = codePointLength(value.trim());
  const over = length > MAX_CARD_TEXT;

  return (
    <div className="field">
      <div className="field-label-row">
        <label htmlFor={id}>{label}</label>
        <span id={`${id}-count`} className={over ? "char-count over" : "char-count"}>
          {length} / {MAX_CARD_TEXT}
        </span>
      </div>
      <input
        id={id}
        name={name}
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-count${error ? ` ${id}-error` : ""}`}
      />
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
