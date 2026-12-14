import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/server/data";
import { CreateDeckForm } from "./create-deck-form";

export default function HomePage() {
  return (
    <>
      <h1>Your study decks</h1>
      <p className="notice">
        No login needed. <strong>All decks are public:</strong> anyone using StudySprint can see
        every deck and card, so don&apos;t add anything private.
      </p>

      <section className="panel">
        <h2>Create a deck</h2>
        <CreateDeckForm />
      </section>

      <h2>All decks</h2>
      <Suspense fallback={<p className="loading">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </>
  );
}

async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="empty-state">No decks yet. Create your first one above to get started!</p>;
  }

  return (
    <ul className="deck-list">
      {decks.map((deck) => (
        <li key={deck.id} className="deck-row">
          <Link href={`/decks/${deck.id}`} className="deck-link">
            {deck.name}
          </Link>
          <span className="pill">
            {deck.cardCount} {deck.cardCount === 1 ? "card" : "cards"}
          </span>
        </li>
      ))}
    </ul>
  );
}
