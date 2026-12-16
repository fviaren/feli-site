import { describe, expect, it } from "vitest";
import { withText } from "./by-id";

describe("withText", () => {
  const facts = [
    { id: "b", year: 2020 },
    { id: "a", year: 2010 },
  ] as const;

  it("keeps the order of the facts, not of the text", () => {
    const joined = withText(facts, {
      a: { title: "First" },
      b: { title: "Second" },
    });

    expect(joined.map(({ id }) => id)).toEqual(["b", "a"]);
  });

  it("joins each fact with the words for its id, keeping the id", () => {
    const joined = withText(facts, {
      a: { title: "First" },
      b: { title: "Second" },
    });

    expect(joined[0]).toEqual({ id: "b", year: 2020, title: "Second" });
  });

  it("needs words for every id", () => {
    // @ts-expect-error: "b" has no words, which fails the typecheck
    withText(facts, { a: { title: "First" } });
  });
});
