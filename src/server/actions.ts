"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { validateDeckName } from "@/domain/leitner";
import { createDeck } from "./data";

export type CreateDeckState = {
  errors?: { name?: string; form?: string };
  values?: { name: string };
};

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";

  const result = validateDeckName(name);
  if (!result.ok) return { errors: result.errors, values: { name } };

  let id: string;
  try {
    ({ id } = await createDeck(result.value.name));
  } catch (error) {
    console.error("createDeck failed", error);
    return {
      errors: { form: "Could not create the deck. Please try again." },
      values: { name },
    };
  }

  revalidatePath("/");
  redirect(`/decks/${id}`);
}
