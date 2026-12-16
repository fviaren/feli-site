// Content is split in two: facts that are the same in every language, like
// dates, images and links, each with an id, and each language's words for
// those ids. These join them back together.

/** The ids in a list of facts, as a union, for typing each language's text */
export type IdOf<Facts extends readonly { id: string }[]> = Facts[number]["id"];

/** Each fact with its words, in the order of the facts. The id stays on
 * the result, as the React key, so what's on the page can be traced back
 * to its entry in the language files */
export const withText = <Fact extends { id: string }, Text>(
  facts: readonly Fact[],
  text: Record<Fact["id"], Text>,
): (Fact & Text)[] =>
  facts.map((fact) => {
    const id: Fact["id"] = fact.id;

    return { ...fact, ...text[id] };
  });
