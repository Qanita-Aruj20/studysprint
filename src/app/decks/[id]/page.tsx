import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { countCardsByBox } from "@/domain/leitner";
import { getDeck, listCards, type Card } from "@/server/data";
import { AddCardForm } from "./add-card-form";
import { BoxProgress } from "./box-progress";

type Props = { params: Promise<{ id: string }> };

export default function DeckPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="loading">Loading deck…</p>}>
      <DeckDetails params={params} />
    </Suspense>
  );
}

async function DeckDetails({ params }: Props) {
  const { id } = await params;
  await connection();
  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();

  return (
    <>
      <p className="back-link">
        <Link href="/">All decks</Link>
      </p>
      <div className="deck-heading">
        <h1>{deck.name}</h1>
        {cards.length > 0 && (
          <Link href={`/decks/${deck.id}/study`} className="button button-primary study-link">
            Study
          </Link>
        )}
      </div>

      {cards.length === 0 && (
        <p className="notice">Add some cards below before you can study this deck.</p>
      )}

      <section className="panel">
        <h2>Add a card</h2>
        <AddCardForm deckId={deck.id} />
      </section>

      <h2>Cards</h2>
      <CardList cards={cards} />
    </>
  );
}

function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="empty-state">
        This deck has no cards yet. Add your first card above to start studying!
      </p>
    );
  }

  return (
    <>
      <BoxProgress counts={countCardsByBox(cards)} />
      <table className="card-table">
        <thead>
          <tr>
            <th scope="col">Front</th>
            <th scope="col">Back</th>
            <th scope="col">Box</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((card) => (
            <tr key={card.id}>
              <td data-label="Front">{card.front}</td>
              <td data-label="Back">{card.back}</td>
              <td data-label="Box">
                <span className={`box-badge box-${card.box}`}>{card.box}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
