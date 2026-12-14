"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Outcome } from "@/domain/leitner";
import { recordAnswerAction, type RecordAnswerResult } from "@/server/actions";
import type { Card } from "@/server/data";

/** What the browser needs of a Card to study it. */
export type StudyCard = Pick<Card, "id" | "front" | "back" | "box">;

type Props = {
  /** Every Card in the Deck, already in study order. */
  cards: StudyCard[];
  deckHref: string;
};

/** Steps through a Study session, one Card at a time, each shown exactly once. */
export function StudySession({ cards, deckHref }: Props) {
  // Copy the session into state once, so a re-render from the server can't change it mid-session.
  const [session] = useState(cards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tally, setTally] = useState({ got: 0, missed: 0 });
  // Blocks a second answer before React re-renders the disabled buttons.
  const savingRef = useRef(false);

  if (index >= session.length) {
    return <Summary total={session.length} {...tally} deckHref={deckHref} />;
  }

  const card = session[index];

  async function answer(outcome: Outcome) {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError(null);

    let result: RecordAnswerResult;
    try {
      result = await recordAnswerAction(card.id, outcome);
    } catch {
      // A network failure or server crash: the action never returned.
      result = { ok: false, error: "Could not save your answer. Please try again." };
    }

    savingRef.current = false;
    setSaving(false);
    if (!result.ok) {
      setError(result.error); // Stay on this Card so the learner can retry.
      return;
    }
    setTally((t) => ({ ...t, [outcome]: t[outcome] + 1 }));
    setRevealed(false);
    setIndex((i) => i + 1);
  }

  return (
    <section aria-label="Study card">
      <p>
        <span className="study-position">
          {index + 1} / {session.length}
        </span>{" "}
        · Box {card.box}
      </p>

      <p className="study-front">{card.front}</p>

      {!revealed ? (
        <button type="button" onClick={() => setRevealed(true)}>
          Show answer
        </button>
      ) : (
        <>
          <p className="study-back">{card.back}</p>
          <button type="button" onClick={() => answer("got")} disabled={saving}>
            Got it
          </button>{" "}
          <button type="button" onClick={() => answer("missed")} disabled={saving}>
            Missed it
          </button>
          {saving && <span aria-live="polite"> Saving…</span>}
        </>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

type SummaryProps = { total: number; got: number; missed: number; deckHref: string };

function Summary({ total, got, missed, deckHref }: SummaryProps) {
  return (
    <section aria-label="Session summary">
      <h2>Session complete</h2>
      <ul>
        <li>Total: {total}</li>
        <li>Got it: {got}</li>
        <li>Missed it: {missed}</li>
      </ul>
      <p>
        <Link href={deckHref}>Back to deck</Link>
        {" · "}
        {/* A full page load, so the new session reads the Boxes just saved. */}
        <a href={`${deckHref}/study`}>Study again</a>
      </p>
    </section>
  );
}
