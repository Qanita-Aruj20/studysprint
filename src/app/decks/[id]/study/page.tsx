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
    <Suspense fallback={<p>Loading study session…</p>}>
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
        <h1>Study: {deck.name}</h1>
        <p className="notice">This deck has no cards yet.</p>
        <p>
          <Link href={deckHref}>Add some cards to the deck</Link>
        </p>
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
      <h1>Study: {deck.name}</h1>
      <StudySession cards={session} deckHref={deckHref} />
    </>
  );
}
