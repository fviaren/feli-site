import { describe, expect, it } from "vitest";
import { languageLabel } from "./languageLabel";

describe("languageLabel", () => {
  it("translates the levels that are words", () => {
    const english = { id: "english", name: "English", level: "bilingual" };

    expect(languageLabel({ ...english, level: "bilingual" }, "en")).toBe(
      "English (bilingual)",
    );
    expect(
      languageLabel({ ...english, name: "Español", level: "native" }, "es"),
    ).toBe("Español (nativo)");
  });

  it("keeps a CEFR level as it is", () => {
    expect(
      languageLabel({ id: "german", name: "Alemán", level: "B2" }, "es"),
    ).toBe("Alemán (B2)");
  });
});
