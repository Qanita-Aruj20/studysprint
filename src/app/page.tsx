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

      <h2>Create a deck</h2>
      <CreateDeckForm />

      <h2>All decks</h2>
      <Suspense fallback={<p>Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </>
  );
}

async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p>No decks yet. Create your first one above to get started!</p>;
  }

  return (
    <ul className="deck-list">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`}>{deck.name}</Link> ({deck.cardCount}{" "}
          {deck.cardCount === 1 ? "card" : "cards"})
        </li>
      ))}
    </ul>
  );
}
