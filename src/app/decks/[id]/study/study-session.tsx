"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Outcome } from "@/domain/leitner";
import { recordAnswerAction, type RecordAnswerResult } from "@/server/actions";
import type { Card } from "@/server/data";
import { Flashcard } from "./flashcard";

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
    <section aria-label="Study card" className="study">
      <div className="study-status">
        <span className="pill study-position">
          <span className="visually-hidden">Card </span>
          {index + 1} / {session.length}
        </span>
        <span className={`pill box-pill box-${card.box}`}>Box {card.box}</span>
      </div>
      <progress
        className="study-progress"
        value={index}
        max={session.length}
        aria-hidden="true"
      />

      <Flashcard key={card.id} front={card.front} back={card.back} revealed={revealed} />

      <div className="study-actions">
        {!revealed ? (
          <button
            type="button"
            className="button button-primary button-large"
            onClick={() => setRevealed(true)}
          >
            Show answer
          </button>
        ) : (
          <>
            <button
              type="button"
              className="button button-got button-large"
              onClick={() => answer("got")}
              disabled={saving}
            >
              Got it
            </button>
            <button
              type="button"
              className="button button-missed button-large"
              onClick={() => answer("missed")}
              disabled={saving}
            >
              Missed it
            </button>
          </>
        )}
      </div>
      {/* Always mounted, so screen readers announce "Saving…" when it appears. */}
      <p className="saving" aria-live="polite">
        {saving ? "Saving…" : ""}
      </p>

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
    <section aria-label="Session summary" className="summary">
      <h2>Session complete</h2>
      <ul className="summary-tally">
        <li className="tally tally-total">
          <span className="tally-count">{total}</span> Total
        </li>
        <li className="tally tally-got">
          <span className="tally-count">{got}</span> Got it
        </li>
        <li className="tally tally-missed">
          <span className="tally-count">{missed}</span> Missed it
        </li>
      </ul>
      <p className="summary-actions">
        <Link href={deckHref} className="button button-secondary">
          Back to deck
        </Link>
        {/* A full page load, so the new session reads the Boxes just saved. */}
        <a href={`${deckHref}/study`} className="button button-primary">
          Study again
        </a>
      </p>
    </section>
  );
}
