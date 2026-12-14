import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BOXES, countCardsByBox } from "@/domain/leitner";
import { getDeck, listCards, type Card } from "@/server/data";
import { AddCardForm } from "./add-card-form";

type Props = { params: Promise<{ id: string }> };

export default function DeckPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading deck…</p>}>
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
      <h1>{deck.name}</h1>

      {cards.length > 0 ? (
        <p>
          <Link href={`/decks/${deck.id}/study`} className="study-link">
            Study
          </Link>
        </p>
      ) : (
        <p className="notice">Add some cards below before you can study this deck.</p>
      )}

      <h2>Add a card</h2>
      <AddCardForm deckId={deck.id} />

      <h2>Cards</h2>
      <CardList cards={cards} />
    </>
  );
}

function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return <p>This deck has no cards yet. Add your first card above to start studying!</p>;
  }

  const counts = countCardsByBox(cards);
  return (
    <>
      <ul className="box-counts" aria-label="Cards per box">
        {BOXES.map((box) => (
          <li key={box}>
            Box {box}: {counts[box]}
          </li>
        ))}
      </ul>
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
              <td>{card.front}</td>
              <td>{card.back}</td>
              <td>{card.box}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
