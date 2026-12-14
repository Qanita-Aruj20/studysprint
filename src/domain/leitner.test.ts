import { describe, expect, it } from "vitest";
import {
  countCardsByBox,
  isOutcome,
  nextBox,
  studyOrder,
  validateCard,
  validateDeckName,
  type Box,
} from "./leitner";

describe("validateDeckName", () => {
  it("accepts a plain name", () => {
    expect(validateDeckName("Spanish")).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it("trims leading and trailing whitespace (AC4)", () => {
    expect(validateDeckName(" Spanish ")).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "   "],
    ["tabs and newlines", "\t\n "],
  ])("rejects a %s name with a name error (AC2)", (_label, input) => {
    const result = validateDeckName(input);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.name).toMatch(/required/i);
  });

  it.each([
    ["1 character", "a"],
    ["100 characters", "a".repeat(100)],
    ["100 characters inside surrounding spaces", `  ${"a".repeat(100)}  `],
    ["100 emoji (code points, not UTF-16 units)", "😀".repeat(100)],
  ])("accepts %s (AC3)", (_label, input) => {
    expect(validateDeckName(input).ok).toBe(true);
  });

  it.each([
    ["101 characters", "a".repeat(101)],
    ["101 emoji", "😀".repeat(101)],
  ])("rejects %s with a name error (AC3)", (_label, input) => {
    const result = validateDeckName(input);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.name).toMatch(/100/);
  });
});

describe("validateCard", () => {
  it("rejects an empty front with 'Front is required' on front (AC8)", () => {
    expect(validateCard({ front: "", back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "  \t\n "],
  ])("rejects a %s back with 'Back is required' on back (AC8)", (_label, back) => {
    expect(validateCard({ front: "hola", back })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects a whitespace-only front with 'Front is required' on front (AC8)", () => {
    expect(validateCard({ front: "   ", back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("reports errors on both fields when both are wrong (AC8)", () => {
    expect(validateCard({ front: " ", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: {
        front: "Front is required",
        back: "Back must be at most 200 characters",
      },
    });
  });

  it.each([
    ["front of 200 characters", { front: "a".repeat(200), back: "b" }],
    ["back of 200 characters", { front: "a", back: "b".repeat(200) }],
    ["front of 200 emoji (code points, not UTF-16 units) (AC10)", { front: "😀".repeat(200), back: "b" }],
  ])("accepts a %s (AC9)", (_label, input) => {
    expect(validateCard(input)).toEqual({ ok: true, value: input });
  });

  it("rejects a 201-character front with an error on front (AC9)", () => {
    expect(validateCard({ front: "a".repeat(201), back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be at most 200 characters" },
    });
  });

  it("trims both fields before returning them (AC11)", () => {
    expect(validateCard({ front: "  x  ", back: "\thello\n" })).toEqual({
      ok: true,
      value: { front: "x", back: "hello" },
    });
  });

  it("measures length after trimming, so 200 characters in surrounding spaces is accepted (AC11)", () => {
    const front = `  ${"a".repeat(200)}  `;
    expect(validateCard({ front, back: "b" })).toEqual({
      ok: true,
      value: { front: "a".repeat(200), back: "b" },
    });
  });

  it("rejects a 201-character back with an error on back (AC9)", () => {
    const result = validateCard({ front: "hola", back: "a".repeat(201) });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.back).toMatch(/200/);
      expect(result.errors.front).toBeUndefined();
    }
  });
});

describe("countCardsByBox", () => {
  it("counts Cards in each of Boxes 1–5, including empty Boxes (AC12)", () => {
    const cards: { box: Box }[] = [{ box: 1 }, { box: 1 }, { box: 3 }, { box: 5 }];
    expect(countCardsByBox(cards)).toEqual({ 1: 2, 2: 0, 3: 1, 4: 0, 5: 1 });
  });
});

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 5],
  ] as const)("Got it moves Box %i to Box %i (AC14)", (box, expected) => {
    expect(nextBox(box, "got")).toBe(expected);
  });

  it.each([1, 2, 3, 4, 5] as const)("Missed it sends Box %i to Box 1 (AC15)", (box) => {
    expect(nextBox(box, "missed")).toBe(1);
  });
});

describe("studyOrder", () => {
  const card = (id: string, box: Box, createdAt: string) => ({ id, box, createdAt });

  it("studies A (Box 3, oldest), B (Box 1), C (Box 3, newest), D (Box 2) as B, D, A, C (AC17)", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
      card("c", 3, "2026-01-04T00:00:00Z"),
      card("d", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["b", "d", "a", "c"]);
  });

  it("breaks a tie on Box and created_at by id ascending (AC16)", () => {
    const sameTime = "2026-01-01T00:00:00Z";
    const cards = [card("c", 2, sameTime), card("a", 2, sameTime), card("b", 2, sameTime)];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["a", "b", "c"]);
  });

  it("orders by created_at down to the microsecond, as Postgres stores it (AC16)", () => {
    const cards = [
      card("a", 1, "2026-01-01T00:00:00.123456+00:00"),
      card("b", 1, "2026-01-01T00:00:00.123455+00:00"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("puts the Box-1 card first given cards in Boxes 3, 1 and 2", () => {
    const cards = [
      card("three", 3, "2026-01-01T00:00:00Z"),
      card("one", 1, "2026-01-02T00:00:00Z"),
      card("two", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(studyOrder(cards)[0].id).toBe("one");
  });

  it("returns a new array and leaves its input unchanged (AC16)", () => {
    const cards = [card("b", 2, "2026-01-01T00:00:00Z"), card("a", 1, "2026-01-02T00:00:00Z")];
    const before = structuredClone(cards);
    const ordered = studyOrder(cards);
    expect(ordered).not.toBe(cards);
    expect(cards).toEqual(before);
  });
});

describe("isOutcome", () => {
  it.each(["got", "missed"])("accepts %s", (value) => {
    expect(isOutcome(value)).toBe(true);
  });

  it.each([["Got"], ["box"], [""], [3], [null], [undefined], [{ outcome: "got" }]])(
    "rejects %j (AC28)",
    (value) => {
      expect(isOutcome(value)).toBe(false);
    },
  );
});
