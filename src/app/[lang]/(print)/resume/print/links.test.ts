import { describe, expect, it } from "vitest";
import { linkLabel, siteHome } from "./links";

describe("siteHome", () => {
  it("is the plain address in English", () => {
    expect(siteHome("en")).toBe("https://www.felicitasviarenghi.com");
  });

  it("adds the language for the others", () => {
    expect(siteHome("es")).toBe("https://www.felicitasviarenghi.com/es");
  });
});

describe("linkLabel", () => {
  it("leaves out the protocol and www", () => {
    expect(linkLabel("https://www.ombukeep.com")).toBe("ombukeep.com");
    expect(linkLabel("https://github.com/fviaren")).toBe("github.com/fviaren");
  });

  it("keeps the path, without a slash at the end", () => {
    expect(linkLabel("https://www.felicitasviarenghi.com/es")).toBe(
      "felicitasviarenghi.com/es",
    );
    expect(linkLabel("https://www.ombukeep.com/")).toBe("ombukeep.com");
  });
});
