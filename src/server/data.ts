import "server-only";
import type { Box, CardInput } from "@/domain/leitner";
import { supabase } from "./supabase";

/** Thin data layer over Supabase. It holds no rules: validate with the domain module first. */

export type Deck = { id: string; name: string; createdAt: string };
export type DeckSummary = Deck & { cardCount: number };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const DECK_COLUMNS = "id, name, created_at";
type DeckRow = { id: string; name: string; created_at: string };

function toDeck(row: DeckRow): Deck {
  return { id: row.id, name: row.name, createdAt: row.created_at };
}

/** Every Deck, newest first, with its card count. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await supabase()
    .from("decks")
    .select(`${DECK_COLUMNS}, cards(count)`)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });
  if (error) throw error;
  return (data as (DeckRow & { cards: { count: number }[] })[]).map((row) => ({
    ...toDeck(row),
    cardCount: row.cards[0]?.count ?? 0,
  }));
}

/** The Deck with this id, or null if there is none (including ids that aren't UUIDs). */
export async function getDeck(id: string): Promise<Deck | null> {
  if (!UUID.test(id)) return null;
  const { data, error } = await supabase()
    .from("decks")
    .select(DECK_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? toDeck(data as DeckRow) : null;
}

/** Inserts a Deck. `name` must already be validated and trimmed. */
export async function createDeck(name: string): Promise<Deck> {
  const { data, error } = await supabase()
    .from("decks")
    .insert({ name })
    .select(DECK_COLUMNS)
    .single();
  if (error) throw error;
  return toDeck(data as DeckRow);
}

export type Card = {
  id: string;
  deckId: string;
  front: string;
  back: string;
  box: Box;
  createdAt: string;
};

const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";
type CardRow = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

function toCard(row: CardRow): Card {
  return {
    id: row.id,
    deckId: row.deck_id,
    front: row.front,
    back: row.back,
    // The cards.box CHECK constraint guarantees 1–5.
    box: row.box as Box,
    createdAt: row.created_at,
  };
}

/** The Card with this id, or null if there is none (including ids that aren't UUIDs). */
export async function getCard(id: string): Promise<Card | null> {
  if (!UUID.test(id)) return null;
  const { data, error } = await supabase()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? toCard(data as CardRow) : null;
}

/**
 * Moves a Card to `box`, but only if it is still in `fromBox`: a compare-and-set,
 * so two answers that both read the same Box can't both apply.
 * Returns the updated Card, or null if the Card is gone or its Box had changed.
 */
export async function setBox(id: string, fromBox: Box, box: Box): Promise<Card | null> {
  const { data, error } = await supabase()
    .from("cards")
    .update({ box })
    .eq("id", id)
    .eq("box", fromBox)
    .select(CARD_COLUMNS)
    .maybeSingle();
  if (error) throw error;
  return data ? toCard(data as CardRow) : null;
}

/** Every Card in a Deck, oldest first (empty for ids that aren't UUIDs). */
export async function listCards(deckId: string): Promise<Card[]> {
  if (!UUID.test(deckId)) return [];
  const { data, error } = await supabase()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw error;
  return (data as CardRow[]).map(toCard);
}

/** Inserts a Card in Box 1. `front` and `back` must already be validated and trimmed. */
export async function createCard(
  deckId: string,
  card: CardInput,
): Promise<Card> {
  const { data, error } = await supabase()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back })
    .select(CARD_COLUMNS)
    .single();
  if (error) throw error;
  return toCard(data as CardRow);
}
