import "server-only";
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
