import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck } from "@/server/data";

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
  const deck = await getDeck(id);
  if (!deck) notFound();

  return <h1>{deck.name}</h1>;
}
