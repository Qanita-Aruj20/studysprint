import { describe, expect, it } from "vitest";
import { validateDeckName } from "./leitner";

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
