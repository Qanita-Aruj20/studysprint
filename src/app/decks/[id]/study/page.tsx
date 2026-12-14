import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { studyOrder } from "@/domain/leitner";
import { getDeck, listCards } from "@/server/data";
import { StudySession, type StudyCard } from "./study-session";

type Props = { params: Promise<{ id: string }> };

export default function StudyPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="loading">Loading study session…</p>}>
      <Study params={params} />
    </Suspense>
  );
}

async function Study({ params }: Props) {
  const { id } = await params;
  // Always read the saved Boxes: a session must never come from a cache.
  await connection();
  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();

  const deckHref = `/decks/${deck.id}`;

  if (cards.length === 0) {
    return (
      <>
        <StudyHeading name={deck.name} deckHref={deckHref} />
        <div className="empty-state">
          <p>This deck has no cards yet.</p>
          <p>
            <Link href={deckHref} className="button button-primary">
              Add some cards to the deck
            </Link>
          </p>
        </div>
      </>
    );
  }

  // The order is fixed here, when the session starts. Answers don't reorder it.
  const session: StudyCard[] = studyOrder(cards).map(({ id, front, back, box }) => ({
    id,
    front,
    back,
    box,
  }));

  return (
    <>
      <StudyHeading name={deck.name} deckHref={deckHref} />
      <StudySession cards={session} deckHref={deckHref} />
    </>
  );
}

function StudyHeading({ name, deckHref }: { name: string; deckHref: string }) {
  return (
    <>
      <p className="back-link">
        <Link href={deckHref}>Back to deck</Link>
      </p>
      <h1 className="study-title">Study: {name}</h1>
    </>
  );
}
